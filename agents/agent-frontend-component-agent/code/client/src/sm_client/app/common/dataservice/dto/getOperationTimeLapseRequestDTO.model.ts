import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetOperationTimeLapseRequestDTO extends BaseRequestDTO {
    gOperationPk?: number;
    gUiElementPk?: number;
    modulePk?: number;
    planNumber?: number;
    planRevision?: number;
}