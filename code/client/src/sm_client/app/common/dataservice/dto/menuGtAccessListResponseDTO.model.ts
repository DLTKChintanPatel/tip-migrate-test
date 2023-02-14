import { BaseDTO } from '../dto/baseDTO.model';
import { MenuGtAccessDTO } from '../dto/menuGtAccessDTO.model';
export interface MenuGtAccessListResponseDTO extends BaseDTO {
    menuGtAccessList?: MenuGtAccessDTO[];
}