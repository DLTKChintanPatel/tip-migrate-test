import { BaseDTO } from '../dto/baseDTO.model';
export interface GtListEscalationRequestDTO extends BaseDTO {
    gtype?: string;
    stockRoom?: string;
    toolNum?: string;
    escCalibDate?: string;
    escTransDate?: string;
    businessUnit?: string;
}