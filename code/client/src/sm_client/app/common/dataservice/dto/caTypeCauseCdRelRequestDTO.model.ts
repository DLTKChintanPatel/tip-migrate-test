import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTypeCauseCdRelRequestDTO extends BaseRequestDTO {
    caType?: string;
    causeCode?: string;
}