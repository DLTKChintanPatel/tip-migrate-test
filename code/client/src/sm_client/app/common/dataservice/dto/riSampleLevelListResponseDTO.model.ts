import { BaseDTO } from '../dto/baseDTO.model';
import { RiSampLevel } from '../domain/riSampLevel.model';
import { RiSampLevelHist } from '../domain/riSampLevelHist.model';
export interface RiSampleLevelListResponseDTO extends BaseDTO {
    riSmapleLevelList?: RiSampLevel[];
    riSampleLevelHistList?: RiSampLevelHist[];
}