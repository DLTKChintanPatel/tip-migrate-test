import { RequestDTO } from '../dto/requestDTO.model';
import { GSerialAssignDTO } from '../dto/gSerialAssignDTO.model';
export interface SerialAssignRequestDTO extends RequestDTO {
    workOrder?: string;
    businessUnit?: string;
    operator?: string;
    partNumber?: string;
    partRevision?: string;
    customerNumber?: string;
    lotQuantity?: number;
    userAcceptedAllWarnings?: boolean;
    serialAssignments?: GSerialAssignDTO[];
    autoAssigned?: boolean;
}