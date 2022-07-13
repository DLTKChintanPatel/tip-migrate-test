import { GSetup } from '../domain/gSetup.model';
import { AcSecurityGroupDTO } from './acSecurityGroupDTO.model';
import { BaseDTO } from './baseDTO.model';
import { BusinessUnitDTO } from './businessUnitDTO.model';

export interface UserLoginResponseDTO extends BaseDTO {
    isAuthenticated?: boolean;
    businessUnit?: string;
    masterBusinessUnit?: string;
    restrictCustomer?: string;
    restrictSupplier?: string;
    suppliers?: Set<string>;
    restrictSupplierSite?: string;
    vendorName?: string;
    activateSupplierBySiteCode?: boolean;
    loginId?: string;
    isWebAdmin?: boolean;
    isDmViewerOnly?: boolean;
    canEnableLanguages?: boolean;
    isSupplier?: boolean;
    lastName?: string;
    firstName?: string;
    forcePasswordChange?: string;
    securityGroupMap?: Map<any, any>;
    menuAccessMap?: Map<any, any>;
    allowDenyMap?: Map<any, any>;
    securityGroups?: string[];
    consolidatedSecurityGroup?: AcSecurityGroupDTO;
    businessUnitObj?: BusinessUnitDTO;
    setupObj?: GSetup;
    overageDelayInSeconds?: number;
    defaultBU?: string;
    projectAccess?: string;
    loginSessionID?: number;
    deptResp?: string;
    secGrpToGridConfig?: any[];     // Need to change it to GridConfigAccessDTO when the DTO is available.
    supplierSiteCodeMap?: Map<any, any>;
    SQMDashboardQueries?: any[];   // Need to change it to SQMDashboardQueryDTO when the DTO is available.
    approvalGroups?: Map<string, Set<string>>;
    showDashboard?: boolean;
    moduleId?: string;
    empSkillLevel?: string[];
    licenseInfo?: any;   // Need to change it to LicenseResponseDTO when the DTO is available.
    clientModuleList?: any[];  // Need to change it to GSetupModule when the DTO is available.
    supervisor?: string;
    showPartCost?: string;
    motdList?: any[]; // Need to change it to GMotd when the DTO is available.
    personnelId?: string;
    interfaceProfileListForCurrentBU?: string;
    primarySecurityGroup?: string;
    samlUser?: boolean;
    userParameters?: Map<string, string>;
}