import { BaseDTO } from '../dto/baseDTO.model';
import { RskTypePotAreaOfImpactRelDTO } from '../dto/rskTypePotAreaOfImpactRelDTO.model';
export interface RskTypePotAreaOfImpactResponseDTO extends BaseDTO {
    rskTypePotAreaOfImpactRelList?: RskTypePotAreaOfImpactRelDTO[];
}