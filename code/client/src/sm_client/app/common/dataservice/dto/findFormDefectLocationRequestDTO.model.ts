import { BaseRequestDTO } from './baseRequestDTO.model';

export interface FindFormDefectLocationRequestDTO extends BaseRequestDTO {
    defectLocation?: string;
    defectLocDesc?: string;
    moduleType?: string;
}