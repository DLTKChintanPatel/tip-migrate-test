import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtReorderPointReportDTO extends BaseRequestDTO {
    gtype?: string;
    stockRoom?: string;
    itemNumber?: string;
    location?: string;
    reorder?: number;
    reorderQty?: number;
    qtyOnHand?: number;
    itemDesc?: string;
    manufacturer?: string;
}