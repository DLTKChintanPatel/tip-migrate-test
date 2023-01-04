export interface GetAmProccessCodeListRequestDTO {
    processCode?: string;
    description?: string;
    businessUnit?: string;
    parentBusinessUnit?: string;
    allowQueryLbuCodeMaint?: string;
    usingChildren?: boolean;
}