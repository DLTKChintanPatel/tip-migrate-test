import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTypeStdLnRelRequestDTO extends BaseRequestDTO {
    caType?: string;
    messagenum?: string;
}