export interface GetProcessCodesRequestDTO {
    processCode?: string;
    description?: string;
    businessUnit?: string;
    parentBusinessUnit?: string;
    allowQueryLbuCodeMaint?: string;
    screen?: string;
    specification?: string;
    specificationRevision?: string;
    categoryCode?: string;
    internalSpecification?: string;
    internalSpecificationRevision?: string;
    queryLbu?: boolean;
}