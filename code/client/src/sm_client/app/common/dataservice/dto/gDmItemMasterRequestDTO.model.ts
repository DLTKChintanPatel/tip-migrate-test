import { GDmItemMasterRel } from '../domain/gDmItemMasterRel.model';
export interface GDmItemMasterRequestDTO {
    dmsn?: number;
    businessUnit?: string;
    dmItemMasterRelList?: GDmItemMasterRel[];
    warningsAccepted?: boolean;
    deletingAssociatedPN?: boolean;
}