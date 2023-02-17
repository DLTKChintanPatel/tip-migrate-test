import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RskTypePotAreaOfImpactRelDTO } from '../dto/rskTypePotAreaOfImpactRelDTO.model';
export interface RskTypePotAreaOfImpactUpdateSaveRequestDTO extends BaseRequestDTO {
    rskTypePotAreaOfImpactRelRecord?: RskTypePotAreaOfImpactRelDTO;
}