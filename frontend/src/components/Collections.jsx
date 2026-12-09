import { useEffect, useState } from "react";
import { createCollection, deleteCollection, getCollections, setCollectionPhoto } from "../services/collectionService";

const Collections = ({ images, onPreview }) => {
  const [collections, setCollections] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [managing, setManaging] = useState(false);

  useEffect(() => {
    let active = true;
    getCollections().then((data) => { if (active) setCollections(data); })
      .catch((error) => { if (active) setError(error.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const selected = collections.find((collection) => collection._id === selectedId);
  const selectedImages = selected ? images.filter((image) => selected.imageIds.includes(image._id)) : [];

  const create = async (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    setBusy(true); setError("");
    try {
      const collection = await createCollection(name.trim());
      setCollections((current) => [collection, ...current]);
      setName(""); setSelectedId(collection._id); setManaging(true);
    } catch (error) { setError(error.message); }
    finally { setBusy(false); }
  };

  const toggle = async (image) => {
    setBusy(true); setError("");
    try {
      const updated = await setCollectionPhoto(selectedId, image._id, !selected.imageIds.includes(image._id));
      setCollections((current) => current.map((item) => item._id === updated._id ? updated : item));
    } catch (error) { setError(error.message); }
    finally { setBusy(false); }
  };

  const remove = async () => {
    if (!window.confirm(`Delete the collection "${selected.name}"? Your photos will remain in All Photos.`)) return;
    setBusy(true); setError("");
    try {
      await deleteCollection(selectedId);
      setCollections((current) => current.filter((item) => item._id !== selectedId));
      setSelectedId(null); setManaging(false);
    } catch (error) { setError(error.message); }
    finally { setBusy(false); }
  };

  return <section className="p-6 lg:p-8">
    <h1 className="text-3xl font-bold">Collections</h1>
    {error && <p role="alert" className="mt-4 text-sm text-red-400">{error}</p>}
    {loading ? <p className="mt-6 text-slate-400">Loading collections...</p> : !selected ? <>
      <form onSubmit={create} className="mt-6 flex max-w-xl flex-wrap gap-3">
        <label htmlFor="collection-name" className="sr-only">Collection name</label>
        <input id="collection-name" value={name} onChange={(event) => setName(event.target.value)} maxLength={100} placeholder="Collection name" className="min-w-0 flex-1 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-white" />
        <button disabled={busy || !name.trim()} className="rounded-xl bg-indigo-600 px-5 py-3 font-medium disabled:opacity-50">Create collection</button>
      </form>
      {collections.length === 0 ? <p className="mt-8 text-slate-400">Create a collection to organize your photos.</p> : <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{collections.map((item) => <button key={item._id} type="button" onClick={() => { setSelectedId(item._id); setError(""); }} className="rounded-xl border border-slate-800 bg-slate-900 p-5 text-left hover:border-indigo-500"><span className="block font-semibold">{item.name}</span><span className="mt-1 block text-sm text-slate-400">{images.filter((image) => item.imageIds.includes(image._id)).length} photos</span></button>)}</div>}
    </> : <>
      <button type="button" onClick={() => { setSelectedId(null); setManaging(false); setError(""); }} className="mt-6 text-sm text-indigo-400">← All collections</button>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-semibold">{selected.name}</h2><div className="flex gap-2"><button type="button" onClick={() => setManaging(!managing)} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm">{managing ? "Done" : "Manage photos"}</button><button type="button" disabled={busy} onClick={remove} className="rounded-lg border border-red-800 px-4 py-2 text-sm text-red-400 disabled:opacity-50">Delete collection</button></div></div>
      {managing ? <><p className="mt-4 text-sm text-slate-400">Select photos to add or remove them.</p>{images.length === 0 && <p className="mt-4 text-slate-400">Upload photos first.</p>}<div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{images.map((image) => <label key={image._id} className="cursor-pointer rounded-xl border border-slate-800 bg-slate-900 p-3"><img src={image.imageUrl} alt="" className="h-32 w-full object-contain" /><span className="mt-2 flex items-center gap-2 text-sm"><input type="checkbox" disabled={busy} checked={selected.imageIds.includes(image._id)} onChange={() => toggle(image)} /> <span className="truncate">{image.title}</span></span></label>)}</div></> : selectedImages.length === 0 ? <p className="mt-6 text-slate-400">No photos in this collection yet. Use Manage photos to add some.</p> : <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{selectedImages.map((image) => <button key={image._id} type="button" onClick={() => onPreview(image)} className="rounded-xl border border-slate-800 bg-slate-900 p-3 text-left"><img src={image.imageUrl} alt={image.title} className="h-40 w-full object-contain" /><span className="mt-2 block truncate">{image.title}</span></button>)}</div>}
    </>}
  </section>;
};

export default Collections;
