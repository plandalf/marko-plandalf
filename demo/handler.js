import {state} from "../editor.mjs"
export const GET=Run.GET(({params},next)=>{
 if(!Object.hasOwn(state.pages,params.slug)) return new Response('Not found',{status:404})
 return next({page:state.pages[params.slug],shop:state.shop})
})
