import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface TrainingMethodListRequestDTO extends BaseRequestDTO{
    trainingMethod?: string;
    trainingMethodDesc?: string;
}