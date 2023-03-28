import { OverwriteSettings } from '../domain/overwriteSettings.model';
export interface QAToOracleOptions {
   
    HostProfileName?: string;
    CommCode?: string;
    OrganizationID?: string;
    CombineReceivers?: string;
    OverwriteSettings?: OverwriteSettings[];
    ScheduleInterval?: string;
    ScheduleType?: string;
    LogFileSize?: number;
    AdminLoginId?: string;
    ErrorLoggingName?: string;
    SendOnlyCompletedReceiver?: boolean;
    TransactionOwner?: number;
}