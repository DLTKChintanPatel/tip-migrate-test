import { SrLetterDistribution } from '../domain/srLetterDistribution.model';
export interface SaveOrUpdateSrLetterDistributionRequestDTO {
    srLetterDistributionRecord?: SrLetterDistribution;
    isNew?: boolean;
}