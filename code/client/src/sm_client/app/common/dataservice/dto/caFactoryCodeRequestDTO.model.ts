import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaFactoryCodeRequestDTO extends BaseRequestDTO {
    caType?: string;
    caTypeRev?: number;
    loginId?: string;
}