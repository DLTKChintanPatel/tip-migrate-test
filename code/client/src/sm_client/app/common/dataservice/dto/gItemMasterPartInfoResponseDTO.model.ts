import { BaseDTO } from '../dto/baseDTO.model';
export interface GItemMasterPartInfoResponseDTO extends BaseDTO {
    partNumberDescription?: string;
    commodityCode?: string;
}