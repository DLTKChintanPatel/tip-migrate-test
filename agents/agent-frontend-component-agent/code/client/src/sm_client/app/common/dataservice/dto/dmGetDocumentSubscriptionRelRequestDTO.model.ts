import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DmGetDocumentSubscriptionRelRequestDTO extends BaseRequestDTO {
    dmsn?: number;
}