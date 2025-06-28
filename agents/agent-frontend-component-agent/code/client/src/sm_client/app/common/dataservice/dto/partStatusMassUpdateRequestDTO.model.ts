import { PartStatusSaveRequestDTO } from '../dto/partStatusSaveRequestDTO.model';
export interface PartStatusMassUpdateRequestDTO {
    partStatusRecords?: PartStatusSaveRequestDTO[];
    businessUnit?: string;
    masterBusinessUnit?: string;
    activateOutboundPoRouting?: string;
    loginId?: string;
}