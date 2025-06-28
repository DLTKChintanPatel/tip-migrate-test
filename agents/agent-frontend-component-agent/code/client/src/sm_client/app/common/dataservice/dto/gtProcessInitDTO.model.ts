import { GtPreventMaintenance } from '../domain/gtPreventMaintenance.model';
export interface GtProcessInitDTO {
    false?: boolean;
    calType?: string;
    temperature?: number;
    humidity?: number;
    toolsType?: string;
    newArticle?: boolean;
    weekly?: boolean;
    monthly?: boolean;
    quarterly?: boolean;
    semiAnnual?: boolean;
    annual?: boolean;
    uses?: boolean;
    interval?: boolean;
    prevMaintenanceList?: GtPreventMaintenance[];
}