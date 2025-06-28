import { TmTrainingType } from "../domain/tmTrainingType.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";


export interface TrainingTypeUpdateRequestDTO extends BaseRequestDTO {
    trainingTypeRecord?: TmTrainingType;
    isNew?: boolean;
    reactivating?: boolean;
}