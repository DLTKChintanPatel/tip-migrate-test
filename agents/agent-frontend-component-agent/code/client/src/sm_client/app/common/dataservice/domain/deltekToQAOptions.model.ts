import { OverwriteSettings } from '../domain/overwriteSettings.model';
import { OrganizationFilterItem } from '../domain/organizationFilterItem.model';
import { WarehouseFilterItem } from '../domain/warehouseFilterItem.model';
export interface DeltekToQAOptions {
    
    StartDate?: string;
    RevisionControl?: boolean;
    UnitOfMeasureControl?: boolean;
    SiteCodeUFR?: string;
    SubstitutePartNumber?: string;
    POLineTypes?: string;
    HostProfileName?: string;
    CompanyID?: string;
    OverwriteSettings?: OverwriteSettings[];
    ScheduleInterval?: string;
    ScheduleType?: string;
    LogFileSize?: number;
    AdminLoginId?: string;
    ErrorLoggingName?: string;
    ActivateWorkOrderPickList?: boolean;
    ActivateWOCustomer?: boolean;
    ActivateWORouting?: boolean;
    ActivateWOBOM?: boolean;
    ActivateWorkOrderSNAssign?: boolean;
    ActivateWOClsCmpUpdate?: boolean;
    OrganizationID?: string;
    WarehouseID?: string;
    NumberOfLeftMostCharacters?: number;
    Organizations?: OrganizationFilterItem[];
    Warehouses?: WarehouseFilterItem[];
    NLCharsForOrgFilter?: number;
    LoginIDLength?: number;
    ActivateSecurityGroup?: boolean;
    ActivateLoginCP?: boolean;
    ActivateCPADMIN?: boolean;
    AllowOrgIdFilteringProject?: boolean;
}