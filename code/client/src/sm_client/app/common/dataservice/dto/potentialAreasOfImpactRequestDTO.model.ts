
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface PotentialAreasOfImpactRequestDTO extends BaseRequestDTO {
    potAreaOfImpactName?: string;
    rskType?: string;
    potAreaOfImpactNameList?: string[];
}