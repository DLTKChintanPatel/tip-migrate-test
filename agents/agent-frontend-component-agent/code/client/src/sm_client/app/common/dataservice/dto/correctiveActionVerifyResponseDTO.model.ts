import { BaseDTO } from '../dto/baseDTO.model';
export interface CorrectiveActionVerifyResponseDTO extends BaseDTO {
    found?: boolean;
    inNcTypeToCaTypeRelation?: boolean;
}