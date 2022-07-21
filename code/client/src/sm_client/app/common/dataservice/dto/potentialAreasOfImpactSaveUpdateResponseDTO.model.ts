import {BaseDTO} from "./baseDTO.model";
import {RskPotAreaOfImpact} from "../domain/rskPotAreaOfImpact.model";

export interface PotentialAreasOfImpactSaveUpdateResponseDTO extends BaseDTO {
    rskPotAreaOfImpact?: RskPotAreaOfImpact;
}