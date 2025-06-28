import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetUpperLevelTcRequestDTO extends BaseRequestDTO {
    ulsn?: number;
}