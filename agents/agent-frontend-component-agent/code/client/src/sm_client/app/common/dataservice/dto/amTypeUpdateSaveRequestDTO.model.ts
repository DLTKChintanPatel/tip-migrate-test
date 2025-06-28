import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { AmType } from '../domain/amType.model';
import { AmTypeExt } from '../domain/amTypeExt.model';
export interface AmTypeUpdateSaveRequestDTO extends BaseRequestDTO {
    amType?: AmType;
    histReactivate?: string;
    isDeleting?: boolean;
    memoText?: string;
    memoTextEdited?: boolean;
    amTypeExt?: AmTypeExt;
}