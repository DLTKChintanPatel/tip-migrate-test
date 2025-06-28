import { BaseInterface } from "./baseInterface.model";



export interface GInspSkillClass extends BaseInterface {
     GInspSkillClassPk?: number;
     skillClass?: string;
     skillClassDesc?: string;
     businessUnit?: string;
     RStatus?: string;
     dateRevised?: Date;
     revisedBy?: string;
}