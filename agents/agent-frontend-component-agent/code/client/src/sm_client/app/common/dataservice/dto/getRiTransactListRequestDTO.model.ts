import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetRiTransactListRequestDTO extends BaseRequestDTO {
    receiverNum?: string;
    partNumber?: string;
    useAllMbuCbu?: boolean;
}