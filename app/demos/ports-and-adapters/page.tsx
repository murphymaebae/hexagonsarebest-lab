'use client';
import { useState } from 'react';

type Store = { save: (k:string, v:string)=>void; get:(k:string)=>string|undefined }
const memoryStore = (): Store => {
  const db: Record<string,string> = {};
  return { save:(k,v)=>{db[k]=v}, get:(k)=>db[k] }
}
const consoleNotify = (msg: string) => { /* pretend side effect */ }

function makeGreeter(store: Store){
  return {
    greet(name: string){
      const msg = `hello, ${name}`;
      store.save('last', msg);
      consoleNotify(msg);
      return msg;
    },
    last(){ return store.get('last') ?? '(none)' }
  };
}

export default function Demo(){
  const [name, setName] = useState('world');
  const [storeType] = useState<'memory'>('memory');
  const store = memoryStore();
  const greeter = makeGreeter(store);
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl">ports & adapters</h1>
      <p className="text-muted max-w-prose">
        the domain has no idea where data is stored or how notifications are sent. swap adapters without touching core logic.
      </p>
      <div className="card space-y-3">
        <label className="block">name</label>
        <input value={name} onChange={e=>setName(e.target.value)} className="border border-line rounded p-2"/>
        <div className="flex gap-3 items-center">
          <button className="border border-line rounded px-3 py-1" onClick={()=>alert(greeter.greet(name))}>greet</button>
          <span className="pill">store: {storeType}</span>
          <span className="pill">last: {greeter.last()}</span>
        </div>
      </div>
    </div>
  );
}
