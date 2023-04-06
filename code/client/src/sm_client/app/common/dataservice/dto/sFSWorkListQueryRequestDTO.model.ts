
export interface SFSWorkListQueryRequestDTO {
    partNumber?: string;
    workOrder?: string;
    workCenter?: string;
    currentOperation?: string;
    lastOperation?: string;
    dateReleased?: string;
    factoryCode?: string;
    warehouse?: string;
    serialNumber?: string;
    workOrderStatus?: string;
    maxRecordCount?: number;
    businessUnit?: string;
    masterBusinessUnit?: string;
    projectAccess?: string;
    activateProjAccs?: string;
    sigNumOfPrjCh?: number;
    inclNullProjects?: string;
    loginId?: string;
}