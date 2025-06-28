
import { BaseRequestDTO } from './baseRequestDTO.model';


export interface TrainingTypeListRequestDTO extends BaseRequestDTO {
    trainingType?: string;
    trainingTypeDesc?: string;
}