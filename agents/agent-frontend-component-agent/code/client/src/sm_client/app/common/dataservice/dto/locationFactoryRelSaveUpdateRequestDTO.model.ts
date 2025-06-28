import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GLocationFactoryRel } from '../domain/gLocationFactoryRel.model';
export interface LocationFactoryRelSaveUpdateRequestDTO extends BaseRequestDTO {
    locateCode?: string;
    locationFactoryRelList?: GLocationFactoryRel[];
}