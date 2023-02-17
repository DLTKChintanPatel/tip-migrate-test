import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RskType } from '../domain/rskType.model';
export interface RskTypeSaveOrUpdateRequestDTO extends BaseRequestDTO {
    rskType?: RskType;
    comments?: string;
    isNew?: boolean;
    isCommentsUpdated?: boolean;
    useHistory?: boolean;
}