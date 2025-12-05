import { TipRStatus } from "../../../types/tipBasicTypes";
import { BaseInterface } from "./baseInterface.model";

export interface QSavedQuerySecGrpRel extends BaseInterface {
    qSavedQuerySecGrpRelPk?: number;
    qSavedQueryId?: number;
    acSecurityGroupPk?: number;
    rStatus?: TipRStatus;
    whoModified?: string;
    dateModified?: Date;
}