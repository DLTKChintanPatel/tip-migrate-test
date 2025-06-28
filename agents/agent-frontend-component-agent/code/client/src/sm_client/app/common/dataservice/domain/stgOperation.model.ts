import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgOperation extends StgMasterBase {
    operationId?: number;
    operationCode?: string;
    departmentCode?: string;
    operationDesc?: string;
    departmentId?: number;
    standardOperationId?: number;
    opControlInspection?: string;
    opControlManufacturing?: string;
    opControlOsp?: string;
}