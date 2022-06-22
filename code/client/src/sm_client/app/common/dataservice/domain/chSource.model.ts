import { BaseInterface } from "./baseInterface.model";



export interface ChSource extends BaseInterface {
     chSourcePk?: number;
     sourceCode?: string;
     businessUnit?: string;
     sourceDesc?: string;
     RStatus?: string;
     dateRevised?: Date;
     revisedBy?: string;
}