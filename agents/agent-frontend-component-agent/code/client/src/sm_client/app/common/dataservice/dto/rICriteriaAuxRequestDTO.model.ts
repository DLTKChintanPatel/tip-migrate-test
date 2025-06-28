import { RequestDTO } from '../dto/requestDTO.model';
export interface RICriteriaAuxRequestDTO extends RequestDTO {
    businessUnit?: string;
    risn?: number;
}