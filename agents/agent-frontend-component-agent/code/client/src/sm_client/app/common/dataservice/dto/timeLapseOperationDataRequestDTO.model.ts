import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TimeLapseOperationDataRequestDTO extends BaseRequestDTO {
    gOperationPk?: number;
    gUiElementPk?: number;
    workOrder?: string;
    opCodeRevision?: number;
    snsn?: number;
    screenName?: string;
    modulePk?: number;
}