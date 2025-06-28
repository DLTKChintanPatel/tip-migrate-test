import { OrganizationFilterItem } from "./organizationFilterItem.model";
import { OverwriteSettings } from "./overwriteSettings.model";
import { WarehouseFilterItem } from "./warehouseFilterItem.model";

export interface QAToD365Options {
    hostProfileName?: string;
    companyID?: string;
    overwriteSettings?: OverwriteSettings[];
    scheduleInterval?: string;
    scheduleType?: string;
    logFileSize?: number;
    adminLoginId?: string;
    errorLoggingName?: string;
    organizationID?: string;
    warehouseID?: string;
    numberOfLeftMostCharacters?: number;
    organizations?: OrganizationFilterItem[];
    warehouses?: WarehouseFilterItem[];
    mfgOperationCompletion?: boolean;
    qcOperationCompletion?: boolean;
    workOrderSNAssign?: boolean;
    NLCharsForOrgFilter?: number;
    traceabilityAssignment?: boolean;
}