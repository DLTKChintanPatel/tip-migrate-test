import { ChBaseDTO } from '../dto/chBaseDTO.model';
import { ChEvaluationDTO } from '../dto/chEvaluationDTO.model';
export interface ChEvaluationListDTO extends ChBaseDTO {
    chEvaluation?: ChEvaluationDTO[];
}