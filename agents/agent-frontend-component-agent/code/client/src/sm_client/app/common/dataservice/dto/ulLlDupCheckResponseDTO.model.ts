import { BaseDTO } from '../dto/baseDTO.model';
export interface UlLlDupCheckResponseDTO extends BaseDTO {
    result?: boolean;
    ulSerialNumber?: string;
    ulPartNumber?: string;
    ulRev?: number;
    allowDupLlForAQty?: string;
    allowDupLlForQty?: number;
    duplicateCount?: number;
}