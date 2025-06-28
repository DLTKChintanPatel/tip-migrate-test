import { BaseDTO } from '../dto/baseDTO.model';
export interface ParentChileBuListResponseDTO extends BaseDTO {
    parentChildBuList?: string[];
    parentBu?: boolean;
}