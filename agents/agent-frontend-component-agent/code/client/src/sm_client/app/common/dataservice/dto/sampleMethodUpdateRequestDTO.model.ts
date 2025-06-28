import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GSamplePlansDTO } from '../dto/gSamplePlansDTO.model';
export interface SampleMethodUpdateRequestDTO extends BaseRequestDTO {
    sampleMethod?: GSamplePlansDTO;
    isNew?: boolean;
    isDeleting?: boolean;
}