
export interface LoginIdQueryRequestDTO {
    loginid?: string;
    personnelId?: string;
    loginidAlias?: string;
    firstname?: string;
    lastname?: string;
    inspStampId?: string;
    email?: string;
    dfltBusinessUnit?: string;
    lastLoggedInDateFrom?: string;
    lastLoggedInDateTo?: string;
    failedLogins?: number;
    departmentNumber?: string;
    supervisorId?: string;
    securityGroupId?: string;
    countryCodeId?: string;
    accesToBusinessUnit?: string;
    supplier?: string;
    siteCode?: string;
    restrictAccessToCustomer?: string;
    project?: string;
    rStatus?: string;
    loadOptions?: any;
    exportingData?: boolean;
}