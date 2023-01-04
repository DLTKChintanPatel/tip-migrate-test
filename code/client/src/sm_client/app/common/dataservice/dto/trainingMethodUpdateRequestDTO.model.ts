import { TmTrainingMethod } from "../domain/tmTrainingMethod.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface TrainingMethodUpdateRequestDTO extends BaseRequestDTO {
    trainingMethodRecord?: TmTrainingMethod;
    isNew?: boolean;
    reactivating?: boolean;
    
}