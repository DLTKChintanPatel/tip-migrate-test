import { BaseInterface } from "./baseInterface.model";


export interface GAppClass extends BaseInterface {
     GAppClassPk?: number;
     appClass?: string;
     businessUnit?: string;
     appDescription?: string;
     RStatus?: string;
     revisedBy?: string;
     dateRevised?: string;
}