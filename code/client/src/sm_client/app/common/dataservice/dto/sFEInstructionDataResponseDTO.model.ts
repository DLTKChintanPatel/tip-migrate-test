import { BaseDTO } from '../dto/baseDTO.model';
import { SFEInstructionDTO } from '../dto/sFEInstructionDTO.model';
import { SFEInstructionConcatenatedDTO } from '../dto/sFEInstructionConcatenatedDTO.model';
import { SnSpecInstructions } from '../domain/snSpecInstructions.model';
export interface SFEInstructionDataResponseDTO extends BaseDTO {
    instructionData?: SFEInstructionDTO[];
    instructionConcatenated?: SFEInstructionConcatenatedDTO;
    nonViewableAttachments?: number[];
    instructionsList?: SnSpecInstructions[];
}