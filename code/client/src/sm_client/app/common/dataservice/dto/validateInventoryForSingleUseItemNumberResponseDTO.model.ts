import { BaseDTO } from '../dto/baseDTO.model';
import { DuplicateInventoryForSingleUseItemNumberResultDTO } from '../dto/duplicateInventoryForSingleUseItemNumberResultDTO.model';
export interface ValidateInventoryForSingleUseItemNumberResponseDTO extends BaseDTO {
    duplicateInventoryForSingleUseItemNumberList?: DuplicateInventoryForSingleUseItemNumberResultDTO[];
}