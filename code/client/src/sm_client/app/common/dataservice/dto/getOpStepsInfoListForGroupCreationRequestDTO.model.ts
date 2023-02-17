import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetOpStepsInfoListForGroupCreationRequestDTO extends BaseRequestDTO {
    operationCode?: string;
    workOrder?: string;
}