import { BaseInterface } from './baseInterface.model';

export class GPlanningType implements BaseInterface {
    gPlanningTypePk?: number;
    planningType?: string;
    planningDesc?: string;
    isDefault?: string;
    RStatus?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: Date;
}