import { OrganizationFilterItem } from "./organizationFilterItem.model";
import { OverwriteSettings } from "./overwriteSettings.model";
import { WarehouseFilterItem } from "./warehouseFilterItem.model";

export interface D365ToQAOptions {
    pOLineTypes?: string;
    hostProfileName?: string;
    companyID?: string;
    overwriteSettings?: OverwriteSettings[];
    scheduleInterval?: string;
    scheduleType?: string;
    logFileSize?: number;
    adminLoginId?: string;
    errorLoggingName?: string;
    activateWorkOrderPickList?: boolean;
    activateWOCustomer?: boolean;
    activateWORouting?: boolean;
    activateWOBOM?: boolean;
    activateWorkOrderSNAssign?: boolean;
    organizationID?: string; //! this property is marked for removal on server
    organizations?: OrganizationFilterItem[];
    warehouses?: WarehouseFilterItem[];
    NLCharsForOrgFilter?: number;
    traceabilityAssignment?: boolean;
}