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