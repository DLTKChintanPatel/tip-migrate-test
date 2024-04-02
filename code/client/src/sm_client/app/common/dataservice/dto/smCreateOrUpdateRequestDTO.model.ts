
export interface SmCreateOrUpdateRequestDTO {
    loginId?: string;
    isSmCreating?: string;
    isSmUpdating?: string;
    isCommentsRevised?: string;
    vnumber?: string;
    vname?: string;
    vstatus?: string;
    mrp_Status?: string;
    parentVNumber?: string;
    vlastRec?: string;
    poYrToDateAmt?: number;
    prevsYrPoTotalAmt?: number;
    srCategory?: string;
    subtierType?: string;
    appliesToFracas?: string;
    toolMfgOnly?: string;
    vtype?: string;
    businessUnit?: string;
    dateLastLogin?: string;
    pymntYrToDateAmt?: number;
    supplierMtsn?: number;
    isSupplierViewOnly?: boolean;
    comments?: string;
    attachmentGrp?: number;
    rstatus?: string;
    supplierStatus?: string;
    fromHost?: string;
    manageSupplierBySiteCode?: boolean;
    defaultSiteCode?: string;
    vpercentGoal?: number;
    vnumberGoal?: number;
    acceptWarning?: boolean;
    calibrationSupplier?: string;
    suppressEscalationEmail?: string;
}