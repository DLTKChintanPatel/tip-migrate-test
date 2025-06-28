import { BaseDTO } from '../dto/baseDTO.model';
import { GItemMaster } from '../domain/gItemMaster.model';
export interface ValidatePartNumberResponseDTO extends BaseDTO {
    isValidPartNumber?: boolean;
    gItemMaster?: GItemMaster;
}