import { BaseDTO } from '../dto/baseDTO.model';
import { SnSpecInstructions } from '../domain/snSpecInstructions.model';
export interface WorkInstructionListResponseDTO extends BaseDTO {
    specInstructionList?: SnSpecInstructions[];
}