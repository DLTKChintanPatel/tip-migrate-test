import { BaseDTO } from '../dto/baseDTO.model';
import { AcMenuItemDTO } from '../dto/acMenuItemDTO.model';
export interface AcMenuItemListResponseDTO extends BaseDTO {
    menuItemAccessList?: AcMenuItemDTO[];
}