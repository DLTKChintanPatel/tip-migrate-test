export type TipBooleanType = "T" | "F";

export type TipRStatus = "A" | "I";

export type UpdateKind = 'Insert'| 'Update'| 'Delete'| 'MoveGroup';

export type SupplierRestrictionObj = {
    supplierSiteCodeMap?: string;
    supplierRestricted?: boolean;
    hasMultipleSupplier?: boolean;
    defaultSupplier?: string;
    defaultSiteCode?: string;
    supplierRestrictedWithSingleSupplier?: boolean
}

export type TipTriStateCheckbox = true | false | undefined;

export type BasicDropdownElement = {
    id: string;
    name: string;
}
