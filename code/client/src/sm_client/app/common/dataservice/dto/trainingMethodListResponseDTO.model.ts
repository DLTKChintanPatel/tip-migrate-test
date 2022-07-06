import { TmTrainingMethod } from "../domain/tmTrainingMethod.model";
import { BaseDTO } from "./baseDTO.model";



export interface TrainingMethodListResponseDTO extends BaseDTO {
     trainingMethodList?: TmTrainingMethod[];

}