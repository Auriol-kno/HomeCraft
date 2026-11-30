export const ROBOT_KEY='homecraft.robot.device.v1';
export const ROBOTS=[
 {id:'tm5',name:'Thermomix TM5',short:'TM5'},
 {id:'tm6',name:'Thermomix TM6',short:'TM6'},
 {id:'tm7',name:'Thermomix TM7',short:'TM7'},
 {id:'monsieur',name:'Monsieur Cuisine Smart',short:'Lidlomix'},
 {id:'cookit',name:'Bosch Cookit',short:'Cookit'},
 {id:'icoook',name:'MPM iCoook Pro MRK-58',short:'iCoook'},
 {id:'maxcook',name:'Zelmer MaxCook ZTR2000',short:'MaxCook'},
 {id:'cookeasy',name:'Kenwood CookEasy+',short:'CookEasy+'},
 {id:'other',name:'Inny robot kuchenny',short:'Robot'},
 {id:'none',name:'Nie posiadam',short:'Robot'}
] as const;
export type RobotId = typeof ROBOTS[number]['id'];
export const isRobotId = (value: unknown): value is RobotId => ROBOTS.some(robot => robot.id === value);
