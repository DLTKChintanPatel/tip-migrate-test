import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TestQueryRequestDTO extends BaseRequestDTO {
    querySQL?: string;
}