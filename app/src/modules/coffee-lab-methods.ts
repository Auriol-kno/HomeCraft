// Canonical IDs for additional methods; existing engine IDs remain unchanged.
export const additionalMethods = [
 {id:'chemex',name:'Chemex',dose:30,water:500,temp:94,seconds:270,kind:'pour'},
 {id:'clever',name:'Clever Dripper',dose:20,water:320,temp:93,seconds:180,kind:'hybrid'},
 {id:'kalita',name:'Kalita Wave',dose:20,water:320,temp:93,seconds:210,kind:'pour'},
 {id:'origami',name:'Origami Dripper',dose:20,water:320,temp:93,seconds:180,kind:'pour'},
 {id:'batch',name:'Batch Brew',dose:60,water:1000,temp:93,seconds:360,kind:'automatic'},
 {id:'switch',name:'Hario Switch',dose:20,water:320,temp:93,seconds:180,kind:'hybrid'},
 {id:'wilfa',name:'Wilfa Svart Pour Over',dose:20,water:320,temp:93,seconds:210,kind:'pour'},
 {id:'cupping',name:'Cupping',dose:12,water:200,temp:93,seconds:240,kind:'tasting'},
] as const;
export const originalMethodIds = ['espresso','aeropress','v60','french','turkish','moka'] as const;
export const defaultMethodOrder: readonly string[] = [...originalMethodIds,...additionalMethods.map(m=>m.id)];
export const METHOD_ORDER_KEY = 'homecraft.coffee.methodOrder.v1';
// Unknown IDs and duplicates are removed; new IDs are appended on upgrade.
export function normalizeMethodOrder(value: unknown): string[] {
 const valid = new Set(defaultMethodOrder);
 const result = Array.isArray(value) ? [...new Set(value.filter((id): id is string => typeof id === 'string' && valid.has(id)))] : [];
 return [...result,...defaultMethodOrder.filter(id=>!result.includes(id))];
}
export function moveMethod(value: unknown, id: string, target: string): string[] {
 const order = normalizeMethodOrder(value);
 const from = order.indexOf(id), to = order.indexOf(target);
 if(from<0 || to<0 || from===to) return order;
 order.splice(from,1); order.splice(to,0,id);
 return order;
}
