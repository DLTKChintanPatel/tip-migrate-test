import { BaseDTO } from '../dto/baseDTO.model';
import { GtProcessItemDTO } from '../dto/gtProcessItemDTO.model';
export interface GtProcessResponseListDTO extends BaseDTO {
    records?: GtProcessItemDTO[];
    totalCount?: number;
}