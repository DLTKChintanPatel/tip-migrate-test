import { ChBaseDTO } from '../dto/chBaseDTO.model';
export interface ChReverseRequestDTO extends ChBaseDTO {
    newChStatus?: string;
    comments?: string;
    clearEvaluationData?: boolean;
}