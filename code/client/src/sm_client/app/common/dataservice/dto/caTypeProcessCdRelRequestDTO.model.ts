import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTypeProcessCdRelRequestDTO extends BaseRequestDTO {
    caType?: string;
    processCode?: string;
}