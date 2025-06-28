import { BidCalculatorDTO } from '../dto/BidCalculatorDTO.model';

export interface BidCalculatorReportRequestDTO {
    partNumber?: string;
    commodityCode?: string;
    bidCalculatorList?: BidCalculatorDTO[];
}