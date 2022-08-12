import { BaseDTO } from '../dto/baseDTO.model';
export interface NonconformanceDispositionManagerDTO extends BaseDTO {
    ncDispManagerPk?: number;
    ncsn?: number;
    ncLetter?: string;
    lineNumber?: number;
    ncLine?: string;
    businessUnit?: string;
    disposition?: string;
    taskCode?: string;
    actionComplete?: string;
    actionCompletedBy?: string;
    dateActionCompleted?: string;
    inspectionComplete?: string;
    inspectedBy?: string;
    dateInspected?: string;
    revision?: number;
    actionNeededMtsn?: number;
    attachmentGrpActionNeeded?: number;
    actionTakenMtsn?: number;
    attachmentGrpActionTaken?: number;
    whoModified?: string;
    dateModified?: string;
}