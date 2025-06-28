import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface AssociatedInventoryRequestDTO extends BaseRequestDTO {
    poNumber?: string;
    poLine?: number;
    poReleaseNum?: number;
    partNumber?: string;
    lotCodeList?: string[];
}