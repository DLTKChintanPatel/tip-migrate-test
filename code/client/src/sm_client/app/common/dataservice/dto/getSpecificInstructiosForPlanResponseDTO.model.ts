import { BaseDTO } from '../dto/baseDTO.model';
import { SnSpecInstructions } from '../domain/snSpecInstructions.model';
export interface GetSpecificInstructiosForPlanResponseDTO extends BaseDTO {
    specificInstructionList?: SnSpecInstructions[];
}