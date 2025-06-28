import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GLocationFactoryRel } from '../domain/gLocationFactoryRel.model';
export interface LocationFactoryRelDeleteRequestDTO extends BaseRequestDTO {
    locationFactoryRel?: GLocationFactoryRel;
}