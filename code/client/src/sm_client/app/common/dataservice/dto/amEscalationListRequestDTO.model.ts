


export interface AmEscalationListRequestDTO  {
     businessUnit?: string;
     auditType?: string;
     amsn?: number;
     fromDate?: Date;
     toDate?: Date;
    supplierSiteCodeMap?: Map<string, Set<string > >;
}