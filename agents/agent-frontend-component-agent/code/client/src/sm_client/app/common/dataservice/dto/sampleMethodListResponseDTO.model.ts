import { BaseDTO } from '../dto/baseDTO.model';
import { GSamplePlansDTO } from '../dto/gSamplePlansDTO.model';
export interface SampleMethodListResponseDTO extends BaseDTO {
    sampleMethodList?: GSamplePlansDTO[];
}