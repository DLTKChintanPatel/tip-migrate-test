import { GDmItemMasterRel } from '../domain/gDmItemMasterRel.model';
export interface DmItemDTO extends GDmItemMasterRel {
    partDesc?: string;
    designAuthority?: string;
    partCriticalityCode?: string;
    partGroup?: string;
    partBuyer?: string;
    partPlanner?: string;
    commRefNum?: string;
}