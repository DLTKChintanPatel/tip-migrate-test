import { OverwriteSettings } from "./overwriteSettings.model";



export interface InterfaceAgentOptions {
    overwriteSettings?: OverwriteSettings[];
    ScheduleInterval?: string;
    ScheduleType?: string;
    LogFileSize?: number;
    AdminLoginId?: string;
    ErrorLoggingName?: string;
    NoOfDaysToPurgeLog?: number;
    NoOfDaysToPurgeSuccRec?: number;
}