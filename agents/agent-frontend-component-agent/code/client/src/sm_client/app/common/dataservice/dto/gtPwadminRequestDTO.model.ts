import { RequestDTO } from '../dto/requestDTO.model';
export interface GtPwadminRequestDTO extends RequestDTO {
    businessUnit?: string;
    gtype?: string;
    stockRoom?: string;
}