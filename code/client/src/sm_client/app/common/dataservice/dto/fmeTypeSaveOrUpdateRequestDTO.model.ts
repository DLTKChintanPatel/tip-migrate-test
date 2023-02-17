import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { FmeType } from '../domain/fmeType.model';
export interface FmeTypeSaveOrUpdateRequestDTO extends BaseRequestDTO {
    fmeType?: FmeType;
    comments?: string;
    isNew?: boolean;
    isCommentsUpdated?: boolean;
}