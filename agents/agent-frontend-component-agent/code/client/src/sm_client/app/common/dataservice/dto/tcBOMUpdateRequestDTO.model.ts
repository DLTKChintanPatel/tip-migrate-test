import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnBomUpper } from '../domain/snBomUpper.model';
import { SnBomLower } from '../domain/snBomLower.model';
export interface TcBOMUpdateRequestDTO extends BaseRequestDTO {
    isNew?: boolean;
    modKeyData?: boolean;
    updateTraceableConfig?: boolean;
    copyUlsn?: number;
    ulMemoTextEdited?: boolean;
    ulMemoText?: string;
    upper?: SnBomUpper;
    orignalRecord?: SnBomUpper;
    lowerList?: SnBomLower[];
    itemConfigRequired?: string;
    rStatusToggle?: boolean;
    isFromWo?: boolean;
}