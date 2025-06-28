import { SrLetterDistribution } from '../domain/srLetterDistribution.model';
import { BaseDTO } from '../dto/baseDTO.model';
export interface SrLetterDistributionListResponseDTO extends BaseDTO {
    srLetterDistributionList?: SrLetterDistribution[];
}