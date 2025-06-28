import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetSpecInstOperationInfoRequestDTO extends BaseRequestDTO {
    operationCode?: string;
    planNumber?: number;
    planRevision?: number;
}