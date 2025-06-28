import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TmpersonnelJobDTO } from '../dto/tmpersonnelJobDTO.model';
export interface TmPersonnelJobListDTO extends BaseRequestDTO {
    tmpersonnelJobDTO?: TmpersonnelJobDTO[];
    pisn?: number;
    isDeleting?: boolean;
    jobCodeValidationType?: string;
    failedJobCode?: string;
    loginId?: string;
    acceptWarning?: boolean;
    acceptInsertSkillRelationWarning?: boolean;
    acceptDeleteWarning?: boolean;
}