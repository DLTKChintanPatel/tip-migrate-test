import { PartStatusSaveRequestDTO } from '../dto/partStatusSaveRequestDTO.model';
export interface DmVendorRelValidationRequestDTO {
    partStatusRecords?: PartStatusSaveRequestDTO[];
    isPartStatusDeleting?: boolean;
}