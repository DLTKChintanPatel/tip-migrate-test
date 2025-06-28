import { BaseDTO } from '../dto/baseDTO.model';
import { SrLetterDistribution } from '../domain/srLetterDistribution.model';
export interface SaveOrUpdateSrLetterDistributionResponseDTO extends BaseDTO {
    srLetterDistributionRecord?: SrLetterDistribution;
}