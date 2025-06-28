
export interface TSRMonthlyResultOptions {
    CalcTypeSet?: string;
    PartNum?: string;
    SupplierNum?: string;
    CommCode?: string;
    PrintGrp?: string;
    MM?: string;
    YYYY?: string;
    RatingType?: string;
    DateGreater?: string;
    DateLess?: string;
    MonthBtns?: string;
    WhatIf?: boolean;
    SRCategory?: string;
    SRCategory_Partnbr?: string;
    SRCategory_CommRef?: string;
    SiteLevelRating?: boolean;
    SiteCode?: string;
    IncludeChildSuppliers?: boolean;
    ScheduleInterval?: string;
    ScheduleType?: string;
    LogFileSize?: number;
    AdminLoginId?: string;
    ErrorLoggingName?: string;
    NoOfDaysToPurgeLog?: number;
    NoOfDaysToPurgeSuccRec?: number;
    PeriodPerRun?: number;
    EndMM?: string;
    EndYYYY?: string;

}