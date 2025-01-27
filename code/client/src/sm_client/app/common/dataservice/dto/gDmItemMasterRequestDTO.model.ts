import { GDmItemMasterRel } from '../domain/gDmItemMasterRel.model';
import { BaseDTO } from './baseDTO.model';

export interface GDmItemMasterRequestDTO extends BaseDTO {
    dmsn?: number;
    businessUnit?: string;
    dmItemMasterRelList?: GDmItemMasterRel[];
    warningsAccepted?: boolean;
    deletingAssociatedPN?: boolean;
}