export interface CodeUpdateRequestDTO {
    code?: string;
    description?: string;
    isDescriptionChanged?: boolean;
    businessUnit?: string;
    doDeleteCode?: boolean;
    loginId?: string;
    allowQueryLbuCodeMaint?: string;
    reactivating?: boolean;
}