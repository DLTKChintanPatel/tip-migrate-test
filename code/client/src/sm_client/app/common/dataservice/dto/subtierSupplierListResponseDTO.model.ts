import { BaseDTO } from '../dto/baseDTO.model';
import { SubtierSupplierListItemDTO } from '../dto/subtierSupplierListItemDTO.model';
export interface SubtierSupplierListResponseDTO extends BaseDTO {
    subtiers?: SubtierSupplierListItemDTO[];
}