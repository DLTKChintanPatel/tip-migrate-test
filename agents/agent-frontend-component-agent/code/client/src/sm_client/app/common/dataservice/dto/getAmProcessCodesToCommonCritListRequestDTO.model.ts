export interface GetAmProcessCodesToCommonCritListRequestDTO {
    processCode?: string;
    businessUnit?: string;
    parentBusinessUnit?: string;
    allowQueryLbuCodeMaint?: string;
    activatedCriterias?: boolean;
    getAllRecords?: boolean;
    queryLbu?: boolean;
}