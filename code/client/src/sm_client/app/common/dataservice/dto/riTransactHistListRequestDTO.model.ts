import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RiTransactHistListRequestDTO extends BaseRequestDTO {
    receiverNum?: string;
}