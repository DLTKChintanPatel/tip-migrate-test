
export interface BidCalculatorDTO {
    supplierId?: string;
    partNumber?: string;
    siteCode?: string;
    supplierName?: string;
    certified?: boolean;
    ratingType?: string;
    rating?: number;
    costFactor?: number;
    bidPrice?: number;
    relativeCost?: number;
    adjustedCost?: number;
    certCreditPercent?: number;
    certCreditAmount?: number;
}