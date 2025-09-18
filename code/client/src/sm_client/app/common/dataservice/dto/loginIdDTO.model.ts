
export interface LoginIdDTO {
    acIdsPk?: number;
    loginid?: string;
    businessUnit?: string;
    firstname?: string;
    lastname?: string;
    dfltBusinessUnit?: string;
    departmentNum?: string;
    supervisor?: string;
    inspStampId?: string;
    restrictAccessToCustomer?: string;
    customerName?: string;
    lastLoggedInDate?: string;
    failedLogins?: number;
    forceChangeNextLogin?: boolean;
    partBuyer?: string;
    partPlanner?: string;
    loginidAlias?: string;
    personnelId?: string;
    workShift?: string;
    showPartCost?: string;
    printPartCost?: string;
    rstatus?: string;
    compositeKey?: string;
}