import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnSpecInstructions } from '../domain/snSpecInstructions.model';
export interface DeleteSpecificInstructionRequestDTO extends BaseRequestDTO {
    specInstructions?: SnSpecInstructions;
}