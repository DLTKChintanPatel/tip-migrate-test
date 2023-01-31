import { DomainBase } from '../domain/domainBase.model';
export interface GDmItemMasterRel extends DomainBase {
    GDmItemMasterRelPk?: number;
    dmsn?: number;
    partNumber?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    dmsnBusinessUnit?: string;
}