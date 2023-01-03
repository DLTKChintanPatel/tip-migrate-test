import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTypeDefectLocRelRequestDTO extends BaseRequestDTO {
    caType?: string;
    defectLocation?: string;
}