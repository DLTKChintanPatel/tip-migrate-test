import { BaseDTO } from '../dto/baseDTO.model';
export interface WorkOrderApprovalValidationResponseDTO extends BaseDTO {
    project?: string;
    useProjMrbAppr?: string;
    buNumSigChar?: number;
    activateAcControlByProjNum?: string;
}