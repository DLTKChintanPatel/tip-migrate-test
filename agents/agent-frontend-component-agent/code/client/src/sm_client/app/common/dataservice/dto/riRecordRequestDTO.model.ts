import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RiRecordRequestDTO extends BaseRequestDTO {
    receiverNumber?: string;
    partNumber?: string;
    useAllMbuCbu?: boolean;
}