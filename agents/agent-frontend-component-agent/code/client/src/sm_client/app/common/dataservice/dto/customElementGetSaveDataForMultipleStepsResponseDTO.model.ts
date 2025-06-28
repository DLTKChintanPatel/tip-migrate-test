import { BaseDTO } from '../dto/baseDTO.model';
import { StepCustomElementSaveDataDTO } from '../dto/stepCustomElementSaveDataDTO.model';
export interface CustomElementGetSaveDataForMultipleStepsResponseDTO extends BaseDTO {
    stepsCustomElementsData?: StepCustomElementSaveDataDTO[];
}