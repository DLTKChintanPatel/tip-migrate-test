import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTypeFactoryCdRelRequestDTO extends BaseRequestDTO {
    caType?: string;
    factoryCode?: string;
}