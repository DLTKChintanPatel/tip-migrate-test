import { SMTPConf } from '../domain/sMTPConf.model';
export interface TEmailOptions {
    
    SMTPServer?: string;
    SMTPPort?: number;
    SMTPUserName?: string;
    SMTPPwd?: string;
    SMTPUserAuth?: string;
    SMTPUseTLS?: string;
    SMTPEmailPurgeDays?: number;
    SMTPEmailAttachUnZip?: string;
    SMTPIncludeHttpEmailLink?: string;
    SMTPHttpEmailOverrideServer?: string;
    AC?: SMTPConf;
    AM?: SMTPConf;
    CA?: SMTPConf;
    CH?: SMTPConf;
    DM?: SMTPConf;
    GT?: SMTPConf;
    IP?: SMTPConf;
    NC?: SMTPConf;
    RI?: SMTPConf;
    RIWarn?: SMTPConf;
    SN?: SMTPConf;
    SPR?: SMTPConf;
    SR?: SMTPConf;
    SRWarn?: SMTPConf;
    TM?: SMTPConf;
    ScheduleInterval?: string;
    ScheduleType?: string;
    LogFileSize?: number;
    AdminLoginId?: string;
    ErrorLoggingName?: string;
    // OAuth 2.0 fields — only populated when AuthMethod is 'OAUTH'
    AuthMethod?: string;        // 'BASIC' | 'OAUTH'
    OAuthProvider?: string;     // 'MICROSOFT365' | 'GMAIL'
    OAuthClientId?: string;
    OAuthClientSecret?: string; // stored encrypted server-side
    OAuthTenantId?: string;     // Microsoft 365 only
}