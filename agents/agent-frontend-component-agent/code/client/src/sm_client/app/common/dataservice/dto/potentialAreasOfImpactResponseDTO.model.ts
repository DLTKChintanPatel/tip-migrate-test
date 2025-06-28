import { RskPotAreaOfImpact } from "../domain/rskPotAreaOfImpact.model";
import { BaseDTO } from "./baseDTO.model";

export interface PotentialAreasOfImpactResponseDTO extends BaseDTO {
    potentialAreasOfImpactList?: RskPotAreaOfImpact[];
}