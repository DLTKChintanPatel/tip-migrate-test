import { OverwriteSettings } from '../domain/overwriteSettings.model';
import { OrganizationFilterItem } from '../domain/organizationFilterItem.model';
import { WarehouseFilterItem } from '../domain/warehouseFilterItem.model';
export interface QAToDeltekOptions {
    WebServiceURL?: string;
    WSTokenUsername?: string;
    WSTokenPassword?: string;
    WSTokenType?: string;
    DeltekSystem?: string;
    OrderPmtDispCode?: string;
    DefaultPIDForAutoRI?: string;
    HostProfileName?: string;
    CompanyID?: string;
    OverwriteSettings?: OverwriteSettings[];
    ScheduleInterval?: string;
    ScheduleType?: string;
    LogFileSize?: number;
    AdminLoginId?: string;
    ErrorLoggingName?: string;
    OrganizationID?: string;
    WarehouseID?: string;
    NumberOfLeftMostCharacters?: number;
    Organizations?: OrganizationFilterItem[];
    Warehouses?: WarehouseFilterItem[];
    NLCharsForOrgFilter?: number;
    MfgOperationCompletion?: boolean;
    QCOperationCompletion?: boolean;
    WorkOrderSNAssign?: boolean;
}