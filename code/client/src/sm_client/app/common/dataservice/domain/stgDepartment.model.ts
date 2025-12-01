import { StgMasterBase } from '../domain/StgMasterBase.model';
export interface StgDepartment extends StgMasterBase {
    departmentId?: number;
    deptCode?: string;
    deptNumber?: string;
    deptName?: string;
}