
export interface BidCalculatorRequestDTO {
    supplierId?: string;
    partNumber?: string;
    businessUnit?: string;
    masterBusinessUnit?: string;
    isActivateSupplierBySiteCode?: boolean;
}