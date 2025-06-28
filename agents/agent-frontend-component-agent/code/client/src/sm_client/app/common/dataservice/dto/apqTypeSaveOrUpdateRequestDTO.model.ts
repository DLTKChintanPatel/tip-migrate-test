import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ApqType } from '../domain/apqType.model';
export interface ApqTypeSaveOrUpdateRequestDTO extends BaseRequestDTO {
    apqType?: ApqType;
    comments?: string;
    isNew?: boolean;
    isCommentsUpdated?: boolean;
    useHistory?: boolean;
}