import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetCustomElementRequestDTO extends BaseRequestDTO {
    customElementPkList?: number[];
}