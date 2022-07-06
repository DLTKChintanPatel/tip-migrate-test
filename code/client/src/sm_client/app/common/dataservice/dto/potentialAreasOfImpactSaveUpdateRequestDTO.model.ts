import {BaseRequestDTO} from "./baseRequestDTO.model";
import {RskPotAreaOfImpact} from "../domain/rskPotAreaOfImpact.model";

export interface PotentialAreasOfImpactSaveUpdateRequestDTO extends BaseRequestDTO {
    rskPotAreaOfImpact?: RskPotAreaOfImpact;
    reactivate?: boolean;
}