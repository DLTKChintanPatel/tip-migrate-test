import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgProject extends StgMasterBase {
    projectId?: number;
    project?: string;
    projectDesc?: string;
    hostProjectId?: number;
    taskId?: number;
    taskNumber?: string;
    taskName?: string;
    contract?: string;
    priorityRating?: string;
    useProjMrbAppr?: string;
}