import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RiRecordDeleteRequestDTO extends BaseRequestDTO {
    risn?: number;
    deleteSpcSession?: boolean;
}