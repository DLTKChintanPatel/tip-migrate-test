import { BaseDTO } from '../dto/baseDTO.model';
import { WoOpStepResultTextDTO } from '../dto/woOpStepResultTextDTO.model';
export interface WoOpStepRelResponseDTO extends BaseDTO {
    woOpStepList?: WoOpStepResultTextDTO[];
}