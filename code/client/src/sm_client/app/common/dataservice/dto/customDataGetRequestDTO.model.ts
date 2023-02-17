import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CustomDataGetRequestDTO extends BaseRequestDTO {
    elementIdList?: number[];
    moduleSn?: number;
    screenName?: string;
}