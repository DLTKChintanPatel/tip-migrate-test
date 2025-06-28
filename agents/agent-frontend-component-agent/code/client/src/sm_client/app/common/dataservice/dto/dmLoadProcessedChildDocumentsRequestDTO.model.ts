import { BaseDTO } from '../dto/baseDTO.model';
export interface DmLoadProcessedChildDocumentsRequestDTO extends BaseDTO {
    childDocSns?: number[];
    businessUnit?: string;
}