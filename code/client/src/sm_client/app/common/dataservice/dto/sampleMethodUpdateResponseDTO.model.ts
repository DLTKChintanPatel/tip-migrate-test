import { BaseDTO } from '../dto/baseDTO.model';
import { GSamplePlansDTO } from '../dto/gSamplePlansDTO.model';
export interface SampleMethodUpdateResponseDTO extends BaseDTO {
    sampleMethod?: GSamplePlansDTO;
}