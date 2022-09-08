import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaType } from '../domain/caType.model';
export interface UpdateNcTypeCaRelationRequestDTO extends BaseRequestDTO {
    caTypeRelation?: CaType[];
    ncType?: string;
}