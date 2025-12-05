import { StgBase } from '../domain/StgBase.model';
export interface StgPersonnelBumJob extends StgBase {
    personnelBumJobId?: number;
    personnelId?: string;
    jobCode?: string;
}