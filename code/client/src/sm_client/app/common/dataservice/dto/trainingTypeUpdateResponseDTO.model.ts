import { TmTrainingType } from "../domain/tmTrainingType.model";
import { BaseDTO } from "./baseDTO.model";


export interface  TrainingTypeUpdateResponseDTO extends BaseDTO {
    trainingTypeRecord?: TmTrainingType;
}