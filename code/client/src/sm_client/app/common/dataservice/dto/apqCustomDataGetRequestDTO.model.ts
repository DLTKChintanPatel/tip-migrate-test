import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ApqCustomDataGetRequestDTO extends BaseRequestDTO {
    elementIdList?: number[];
    apqsn?: number;
    screenName?: string;
}