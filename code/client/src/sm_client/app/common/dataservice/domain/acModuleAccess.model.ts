import { DomainBase } from '../domain/domainBase.model';
export interface AcModuleAccess extends DomainBase {
    acModuleAccessPk?: number;
    securityGroup?: string;
    moduleType?: string;
    accessType?: string;
    acGtsn?: number;
    menuId?: number;
    businessUnit?: string;
    stockRoom?: string;
    gtype?: string;
}