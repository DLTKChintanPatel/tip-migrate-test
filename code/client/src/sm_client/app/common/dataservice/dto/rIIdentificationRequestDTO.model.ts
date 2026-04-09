import { RequestDTO } from '../dto/requestDTO.model';
export interface RIIdentificationRequestDTO extends RequestDTO {
    businessUnit?: string;
    risn?: number;
    reversalComment?: string;
    revertInitiatedStatus?: boolean;  // Flag to indicate this is reverting an initiated record
    deleteSpcSession?: boolean;
}