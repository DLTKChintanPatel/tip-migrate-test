import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgDepartment extends StgMasterBase {
    departmentId?: number;
    deptCode?: string;
    deptNumber?: string;
    deptName?: string;
}