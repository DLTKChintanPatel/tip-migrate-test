import { BaseDTO } from '../dto/baseDTO.model';
import { SnSpecInstructions } from '../domain/snSpecInstructions.model';
export interface SpecificInstructionQueryResponseDTO extends BaseDTO {
    specificInstructionList?: SnSpecInstructions[];
}