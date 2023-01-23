
export interface SrLetterDistributionListRequestDTO {
    distributionName?: string;
    distributionDesc?: string;
    businessUnit?: string;
    rStatus?: string;
    supplier?: string;
    supplierType?: string;
    printGroup?: string;
    mrpStatus?: string;
    srCategory?: string;
    automateDistribution?: string;
    allowMaxRecordsLimit?: boolean;
    queryLbu?: boolean;
}