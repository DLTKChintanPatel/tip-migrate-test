import { BaseDTO } from '../dto/baseDTO.model';
import { BidCalculatorRating } from '../domain/bidCalculatorRating.model';
import { GVendorSites } from '../domain/gVendorSites.model';
export interface BidCalculatorResponseDTO extends BaseDTO {
    supplierId?: string;
    supplierName?: string;
    siteRating?: BidCalculatorRating[];
    siteList?: GVendorSites[];
    ratingType?: string;
    certCreditAmount?: number;
    certCreditPercent?: number;
}