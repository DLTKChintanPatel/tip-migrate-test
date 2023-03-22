import { BaseDTO } from '../dto/baseDTO.model';
import { TestInspectDTO } from '../dto/testInspectDTO.model';
export interface TestInspectListResponseDTO extends BaseDTO {
    partIsOnHold?: boolean;
    userHasSkillLevel?: boolean;
    partNumber?: string;
    partDescription?: string;
    testInspectList?: TestInspectDTO[];
}