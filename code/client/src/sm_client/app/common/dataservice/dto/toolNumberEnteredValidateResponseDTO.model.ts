import { BaseDTO } from '../dto/baseDTO.model';
export interface ToolNumberEnteredValidateResponseDTO extends BaseDTO {
    toolNum?: string;
    toolNumDesc?: string;
    validated?: boolean;
    askToContinue?: boolean;
    message:string;
}
