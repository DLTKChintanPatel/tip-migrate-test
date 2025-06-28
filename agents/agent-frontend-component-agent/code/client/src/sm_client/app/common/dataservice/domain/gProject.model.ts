import { BaseInterface } from './baseInterface.model';
import { StgMasterBase } from './stgMasterBase.model';

export class GProject extends StgMasterBase {
    gProjectPK?: number;
    hostProjectId?: number;
    project?: string;
    projectDesc?: string;
    taskId?: number;
    taskNumber?: string;
    taskName?: string;
    contract?: string;
    contractType?: string;
    priorityRating?: string;
    useProjMrbAppr?: any;
    appliesToFracas?: any;
    whoModified?: string;
    dateModified?: Date;
}