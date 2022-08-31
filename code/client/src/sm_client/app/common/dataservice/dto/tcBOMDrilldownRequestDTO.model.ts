import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcBOMDrilldownRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    partNumber?: string;
    partRev?: string;
    compPartNumber?: string;
    referenceDesignator?: string;
}