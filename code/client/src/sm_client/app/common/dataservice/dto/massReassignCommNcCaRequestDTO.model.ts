import { MassReassCommNcCaRequestObj } from '../dto/massReassCommNcCaRequestObj.model';
export interface MassReassignCommNcCaRequestDTO {
    recordsToBeUpdated?: MassReassCommNcCaRequestObj[];
    moduleDescText?: string;
    actionHistText?: string;
    moduleType?: string;
    tagType?: string;
    businessUnit?: string;
    isMassProcessing?: boolean;
    isMassReversing?: boolean;
    isFromValidationReport?: boolean;
}