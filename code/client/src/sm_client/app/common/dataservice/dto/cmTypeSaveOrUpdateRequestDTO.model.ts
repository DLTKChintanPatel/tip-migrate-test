import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CmType } from '../domain/cmType.model';
export interface CmTypeSaveOrUpdateRequestDTO extends BaseRequestDTO {
    cmType?: CmType;
    newRecord?: boolean;
    useHistory?: boolean;
    isCommentsUpdated?: boolean;
    comments?: string;
}