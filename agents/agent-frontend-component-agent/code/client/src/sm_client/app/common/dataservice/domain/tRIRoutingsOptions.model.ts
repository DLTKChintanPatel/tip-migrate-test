
export interface TRIRoutingsOptions {
    HostProfileName?: string;
    TableName?: string;
    ScheduleInterval?: string;
    ScheduleType?: string;
    LogFileSize?: number;
    AdminLoginId?: string;
    ErrorLoggingName?: string;
    NoOfDaysToPurgeLog?: number;
    NoOfDaysToPurgeSuccRec?: number;
    InterfaceDbType?: string;
    DbConnUrl?: string;
    SchemaName?: string;
    Password?: string;
}