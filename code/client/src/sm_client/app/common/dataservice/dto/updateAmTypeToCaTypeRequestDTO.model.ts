import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaTypeRelationDTO } from '../dto/caTypeRelationDTO.model';
export interface UpdateAmTypeToCaTypeRequestDTO extends BaseRequestDTO {
    caType?: CaTypeRelationDTO;
    auditType?: string;
    isDeleting?: boolean;
}