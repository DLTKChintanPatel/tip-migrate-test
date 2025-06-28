import { ActiveDirectoryAndDatabaseFieldMap } from "./activeDirectoryAndDatabaseFieldMap.model";
import { ActiveDirectoryConfigurationObj } from "./activeDirectoryConfigurationObj.model";
import { OverwriteSettings } from "./overwriteSettings.model";

export interface HostToQAOptions {
   
    CreateMatchingOperation?: boolean;
    ActivateWorkOrderSNAssign?: boolean;
    NoOfDaysToPurge?: number;
    ActivateWOPickList?: boolean;
    ActivateWOBOM?: boolean;
    ActivateWORouting?: boolean;
    OverwriteSettings?: OverwriteSettings[];
    ScheduleInterval?: string;
    ScheduleType?: string;
    LogFileSize?: number;
    AdminLoginId?: string;
    ErrorLoggingName?: string;
    ActivateWoRouteEmail?: string;
    EmailTemplateWoRoute?: string;
    IntWithActiveDirectory?: string;
    ActiveDirectoryConfigurationObj?: ActiveDirectoryConfigurationObj;
    ActiveDirDatabaseFieldMapForPersonnel?: ActiveDirectoryAndDatabaseFieldMap[]
    SubInventories?: string;
}