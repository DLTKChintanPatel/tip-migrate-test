import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TestQueryResponseDTO extends BaseRequestDTO {
    queryResult?: number;
}