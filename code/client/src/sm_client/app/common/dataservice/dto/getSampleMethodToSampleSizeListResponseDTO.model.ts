import { BaseDTO } from '../dto/baseDTO.model';
import { GAqlSampleDTO } from '../dto/gAqlSampleDTO.model';
export interface GetSampleMethodToSampleSizeListResponseDTO extends BaseDTO {
    aqlSampleList?: GAqlSampleDTO[];
}