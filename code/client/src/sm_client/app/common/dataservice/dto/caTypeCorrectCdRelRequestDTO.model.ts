import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTypeCorrectCdRelRequestDTO extends BaseRequestDTO {
    caType?: string;
    correctCode?: string;
}