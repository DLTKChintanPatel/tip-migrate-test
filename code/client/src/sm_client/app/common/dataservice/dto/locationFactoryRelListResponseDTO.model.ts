import { BaseDTO } from '../dto/baseDTO.model';
import { LocationFactoryRelDTO } from '../dto/locationFactoryRelDTO.model';
export interface LocationFactoryRelListResponseDTO extends BaseDTO {
    locationFactoryRelList?: LocationFactoryRelDTO[];
    duplicateFactoryList?: string[];
    factoryListNotSharingModule?: string[];
}