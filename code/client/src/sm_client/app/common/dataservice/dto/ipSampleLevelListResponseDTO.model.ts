import { BaseDTO } from '../dto/baseDTO.model';
import { IpSampLevel } from '../domain/ipSampLevel.model';
import { IpSampLevelHist } from '../domain/ipSampLevelHist.model';
export interface IpSampleLevelListResponseDTO extends BaseDTO {
    ipSmapleLevelList?: IpSampLevel[];
    ipSampleLevelHistList?: IpSampLevelHist[];
}