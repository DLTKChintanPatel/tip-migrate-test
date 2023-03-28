
export interface TLaborDataSyncOptions {
    Username?: string;
    Password?: string;
    ApiUrl?: string;
    ApiKey?: string;
    ScheduleInterval?: string;
    ScheduleType?: string;
    LogFileSize?: number;
    AdminLoginId?: string;
    ErrorLoggingName?: string;
    NoOfDaysToPurgeLog?: number;
    NoOfDaysToPurgeSuccRec?: number;
    autoCleanupThreshold?: number;


}