import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtCommToCritRequestDTO } from '../dto/gtCommToCritRequestDTO.model';
export interface GtCommToCritRequestListDTO extends BaseRequestDTO {
    gtCommtoCritRequest?: GtCommToCritRequestDTO[];
    commRefNum?: string;
}