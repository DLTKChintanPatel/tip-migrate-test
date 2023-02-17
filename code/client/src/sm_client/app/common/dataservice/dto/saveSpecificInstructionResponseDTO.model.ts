import { BaseDTO } from '../dto/baseDTO.model';
import { SnSpecInstructions } from '../domain/snSpecInstructions.model';
export interface SaveSpecificInstructionResponseDTO extends BaseDTO {
    snSpecificInstruction?: SnSpecInstructions;
    planApprovalStatus?: string;
}