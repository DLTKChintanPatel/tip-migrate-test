import { GItemMaster } from '../domain/gItemMaster.model';
export interface SaveItemMasterMassUpdateRequestDTO {
    itemMasterList?: GItemMaster[];
    clearPartFamily?: string;
    serialPattern?: string;
    partFamily?: string;
    clearRouteCode?: string;
    routeNumber?: number;
    routeCode?: string;
    clearPartGroup?: string;
    partGroup?: string;
    clearCountryCode?: string;
    countryCode?: string;
    cotsItem?: string;
}