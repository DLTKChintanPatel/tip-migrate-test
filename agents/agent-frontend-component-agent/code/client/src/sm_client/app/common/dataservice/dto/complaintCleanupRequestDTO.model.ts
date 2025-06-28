import { ChBaseDTO } from '../dto/chBaseDTO.model';
import { ChIdentification } from '../domain/chIdentification.model';
import { ChProductComplaintDTO } from '../dto/chProductComplaintDTO.model';
import { ChEvaluationDTO } from '../dto/chEvaluationDTO.model';
import { ChCca } from '../domain/chCca.model';
import { ChClosure } from '../domain/chClosure.model';
export interface ComplaintCleanupRequestDTO extends ChBaseDTO {
    isChCreating?: boolean;
    isChUpdating?: boolean;
    isChDeleting?: boolean;
    isSerialized?: boolean;
    isLotControlled?: boolean;
    chRecord?: ChIdentification;
    chProductComplaint?: ChProductComplaintDTO[];
    chEvaluation?: ChEvaluationDTO[];
    causeCorrectiveActions?: ChCca[];
    chClosures?: ChClosure[];
}