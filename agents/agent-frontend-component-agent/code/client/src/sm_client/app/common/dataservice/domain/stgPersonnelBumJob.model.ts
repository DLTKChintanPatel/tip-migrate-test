import { StgBase } from '../domain/stgBase.model';
export interface StgPersonnelBumJob extends StgBase {
    personnelBumJobId?: number;
    personnelId?: string;
    jobCode?: string;
}