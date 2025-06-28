import { RequestDTO } from '../dto/requestDTO.model';
export interface GageRRDetailsRequestDTO extends RequestDTO {
    gtrrsn?: number;
    businessUnit?: string;
}