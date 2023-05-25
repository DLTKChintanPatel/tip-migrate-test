import { RequestDTO } from '../dto/requestDTO.model';
export interface RIIdentificationRequestDTO extends RequestDTO {
    businessUnit?: string;
    risn?: number;
    reversalComment?: string;
}