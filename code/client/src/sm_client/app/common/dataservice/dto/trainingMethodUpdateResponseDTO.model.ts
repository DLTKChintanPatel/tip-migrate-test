import { TmTrainingMethod } from "../domain/tmTrainingMethod.model";
import { BaseDTO } from "./baseDTO.model";




export interface TrainingMethodUpdateResponseDTO extends BaseDTO {
     trainingMethodRecord?: TmTrainingMethod;
}