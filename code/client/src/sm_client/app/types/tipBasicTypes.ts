export type TipBooleanType = "T" | "F";

export type TipRStatus = "A" | "I";

export type UpdateKind = 'Insert'| 'Update'| 'Delete'| 'MoveGroup';

export type SupplierRestrictionObj = {
    supplierSiteCodeMap?: { [key: string]: string[] };
    supplierRestricted?: boolean;
    hasMultipleSupplier?: boolean;
    defaultSupplier?: string;
    defaultSiteCode?: string;
    supplierRestrictedWithSingleSupplier?: boolean
}

export type TipTriStateCheckbox = true | false | undefined;

export type TipPair<T, K> = {
    left: T;
    right: K;
}

export type BasicDropdownElement = {
    id: string;
    name: string;
}

export type TipLanguageElementType = {
    key: string;
    display: string;
}

export type ObjectKeyOfElement = {
    supplier?: string;
    partNumber?: string;
    contract?: string;
    project?: string;
    poNumber?: string;
    productGroup?: string;
    programCode?: string;
    planner?: string;
    customer?: string;
    productSubGroup?: string;
    manufacturerPartNumber?: string;
    partCriticality?: string;
    salesOrderNumber?: string;
    salesOrderLineNumber?: string;
    siteCode?: string;
    buyer?: string;
    priorityRating?: string;
    releaseNumber?: string;
    partRevision?: string;
    commodityCode?: string;
    summary?: string;
    endUsePartModelNumber?: string;
    partDescription?: string;
    poLineNumber?: string;
    changeDescription?: string;
};

export enum ModelTypes {
    CmType,
    ExtendedCmRecord,
    ExtendedCaRecord,
}

export enum TraceableElements {
    SERIAL_NUMBER = "Serial Number",
    HEAT_CODE = "Heat Code",
    TRACE_CODE = "Trace Code",
    LOT_CODE = "Lot Code",
    DATE_CODE = "Date Code"
}