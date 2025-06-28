import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RskCustomDataGetRequestDTO extends BaseRequestDTO {
    elementIdList?: number[];
    rsksn?: number;
    screenName?: string;
}