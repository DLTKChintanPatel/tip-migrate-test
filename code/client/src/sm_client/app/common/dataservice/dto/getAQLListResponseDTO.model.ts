import { BaseDTO } from '../dto/baseDTO.model';
import { GAqlSample } from '../domain/gAqlSample.model';
export interface GetAQLListResponseDTO extends BaseDTO {
    aqlSampleList?: GAqlSample[];
}