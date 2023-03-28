import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetEventPartNumberRelListRequestDTO extends BaseRequestDTO {
    eventType?: string;
    revision?: number;
}