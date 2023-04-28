import { GMotd } from '../domain/gMotd.model';
import { GSetup } from '../domain/gSetup.model';
import { AcSecurityGroupDTO } from './acSecurityGroupDTO.model';
import { BaseDTO } from './baseDTO.model';
import { BusinessUnitDTO } from './businessUnitDTO.model';
import { GridConfigAccessDTO } from './gridConfigAccessDTO.model';
import { GSetupModule } from './gSetupModule.model';
import { LicenseResponseDTO } from './licenseResponseDTO.model';
import { SQMDashboardQueryDTO } from './sQMDashboardQueryDTO.model';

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
    securityGroupMap?: Map<any, any>; // Need to update the types of the Maps after checking the servers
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
    secGrpToGridConfig?: GridConfigAccessDTO[];     
    supplierSiteCodeMap?: Map<any, any>;
    SQMDashboardQueries?: SQMDashboardQueryDTO[];   
    approvalGroups?: Map<string, Set<string>>;
    showDashboard?: boolean;
    moduleId?: string;
    empSkillLevel?: string[];
    licenseInfo?: LicenseResponseDTO;   
    clientModuleList?: GSetupModule[];  
    supervisor?: string;
    showPartCost?: string;
    motdList?: GMotd[]; 
    personnelId?: string;
    interfaceProfileListForCurrentBU?: string;
    primarySecurityGroup?: string;
    samlUser?: boolean;
    userParameters?: Map<string, string>;
    //Extra field added used in UserService
    subStepOrder?: number;
    serials?: string[];
    workOrderSerials?: string[];
    selectedSerialNums?: string[];
    hasLangObj?: boolean;

}