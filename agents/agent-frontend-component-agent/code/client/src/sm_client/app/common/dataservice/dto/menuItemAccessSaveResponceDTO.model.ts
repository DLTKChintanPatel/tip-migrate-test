import { BaseDTO } from '../dto/baseDTO.model';
import { MenuItemAccessSaveDTO } from '../dto/menuItemAccessSaveDTO.model';
export interface MenuItemAccessSaveResponceDTO extends BaseDTO {
    moduleAccessChanges?: MenuItemAccessSaveDTO[];
}