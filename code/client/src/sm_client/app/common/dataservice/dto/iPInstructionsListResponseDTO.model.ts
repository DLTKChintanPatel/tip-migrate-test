import { BaseDTO } from '../dto/baseDTO.model';
import { InstructionsTextResponse } from './instructionsTextResponse.model';

export interface IPInstructionsListResponseDTO extends BaseDTO {
    instructions?: InstructionsTextResponse;
}