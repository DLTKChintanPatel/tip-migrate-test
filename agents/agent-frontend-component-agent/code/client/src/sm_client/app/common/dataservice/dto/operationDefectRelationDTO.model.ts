import { GOperationToSnDefect } from '../domain/gOperationToSnDefect.model';
export interface OperationDefectRelationDTO {
    gOperationDefect?: GOperationToSnDefect;
    defectCodeDesc?: string;
}