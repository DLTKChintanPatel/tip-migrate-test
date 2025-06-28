import { WoOpStepResultDTO } from '../dto/woOpStepResultDTO.model';
export interface WoOpStepResultTextDTO extends WoOpStepResultDTO {
    text?: string;
    textEdited?: boolean;
}