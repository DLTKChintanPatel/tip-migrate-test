
import { TmTrainingType } from '../domain/tmTrainingType.model';
import { BaseDTO } from './baseDTO.model';


export interface TrainingTypeListResponseDTO extends BaseDTO {
    trainingTypeList?: TmTrainingType[];
}