import { BaseInterface } from "./baseInterface.model";




export interface NcTaskCode extends BaseInterface {
    ncTaskCodePk?: number;
    taskCode?: string;
    taskDesc?: string;
    taskPlanMtsn?: number;
    attachGrpTaskPlan?: number;
    RStatus?: string;
    businessUnit?: string;
    skillLevel?: string;
    preventPriorTaskEditSeq?: string;
    taskPlanType?: string;
    dateRevised?: Date;
    revisedBy?: string;
    taskPlanMtsnText?: string;
}