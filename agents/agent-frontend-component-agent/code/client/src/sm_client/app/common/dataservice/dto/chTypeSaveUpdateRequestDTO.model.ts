import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChType } from '../domain/chType.model';
export interface ChTypeSaveUpdateRequestDTO extends BaseRequestDTO {
    chType?: ChType;
    histReactivate?: boolean;
    useDefaultForReactivate?: boolean;
    memoText?: string;
    memoTextEdited?: boolean;
}