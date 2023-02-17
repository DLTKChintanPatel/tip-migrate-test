import { RequestDTO } from '../dto/requestDTO.model';
export interface UpdateBlankResultRequestDTO extends RequestDTO {
    amResultPk?: number;
    blankCritDesc?: string;
    blankInstructions?: string;
}