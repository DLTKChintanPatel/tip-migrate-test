import { RequestDTO } from '../dto/requestDTO.model';
export interface GtCalResultRequestDTO extends RequestDTO {
    gtsn?: number;
    businessUnit?: string;
    labelType?: string;
}