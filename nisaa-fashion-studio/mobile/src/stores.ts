import { create } from 'zustand';

type Item = { id:string; title:string; price:number; qty:number };

export const useCart = create<{items:Item[], add:(it:Item)=>void, remove:(id:string)=>void, total:()=>number}>(set=> ({
  items: [],
  add: (it)=> set(state=>{
    const idx = state.items.findIndex(x=>x.id===it.id);
    if(idx>-1){
      const items = [...state.items];
      items[idx].qty += it.qty;
      return { items };
    }
    return { items: [...state.items, it] };
  }),
  remove: (id)=> set(state=>({ items: state.items.filter(x=>x.id!==id) })),
  total: ()=> 0
}));
