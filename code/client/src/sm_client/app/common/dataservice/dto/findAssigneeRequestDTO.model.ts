
export interface FindAssigneeRequestDTO {
    
    isSearchByPerson?: boolean;
    isSearchByApprGrp?: boolean;
    isSearchByCommCode?: boolean;
    isSearchByEndUsePartModelNumber?: boolean;
    searchBySupplier?: boolean;
    searchByCustomerContact?: boolean;
    businessUnit?: string;
    loginId?: string;
    apprGrp?: string;
    description?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    departmentNumber?: string;
    commodityCode?: string;
    endUsePartNum?: string;
    title?: string;
    buyer?: string;
    planner?: string;
    supervisor?: string;
    supplier?: string;
    siteCode?: string;
    includeInternalContact?: boolean;
    includeInactive?: boolean;
    supplierSiteCodeMap?: { [key: string]: string[] };
}