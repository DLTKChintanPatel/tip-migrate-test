import { RequestDTO } from '../dto/requestDTO.model';
export interface RITransactInventoryRequestDTO extends RequestDTO {
    businessUnit?: string;
    receiverNum?: string;
    partNumber?: string;
}