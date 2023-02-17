import { BaseDTO } from '../dto/baseDTO.model';
import { RskTypePotAreaOfImpact } from '../domain/rskTypePotAreaOfImpact.model';
export interface RskTypePotAreaOfImpactUpdateSaveResponseDTO extends BaseDTO {
    rskTypePotAreaOfImpactRelRecord?: RskTypePotAreaOfImpact;
}