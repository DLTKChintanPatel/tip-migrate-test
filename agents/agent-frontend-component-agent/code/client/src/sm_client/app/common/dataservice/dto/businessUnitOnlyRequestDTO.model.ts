import { RequestDTO } from '../dto/requestDTO.model';
export interface BusinessUnitOnlyRequestDTO extends RequestDTO {
    businessUnit?: string;
}