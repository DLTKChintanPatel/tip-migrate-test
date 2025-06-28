
export interface CustomerMasterQueryRequestDTO {
    customerNumber?: string;
    customerName?: string;
    city?: string;
    state?: string;
    country?: string;
    hostAddressId?: string;
    appliesToFracas?: string;
    issuingAgencyCode?: string;
    enterpriseIdentifier?: string;
    RStatus?: string;
    businessUnit?: string;
    queryLbu?: boolean;
}