import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeCustomDataGetRequestDTO extends BaseRequestDTO {
    elementIdList?: number[];
    fmesn?: number;
    screenName?: string;
}