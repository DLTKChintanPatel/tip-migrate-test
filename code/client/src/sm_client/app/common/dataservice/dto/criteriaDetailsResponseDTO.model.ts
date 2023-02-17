import { BaseDTO } from '../dto/baseDTO.model';
import { AmResult } from '../domain/amResult.model';
export interface CriteriaDetailsResponseDTO extends BaseDTO {
    amResult?: AmResult;
    critDesc?: string;
    instMtsn?: number;
    attachmentGrp?: number;
    minScore?: number;
    maxScore?: number;
    weight?: number;
    passFailRequired?: string;
    processCode?: string;
    rowOrder?: number;
    rStatus?: string;
}