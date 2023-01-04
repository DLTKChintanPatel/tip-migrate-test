
import { AcPersonnelTitle } from "../domain/acPersonnelTitle.model";
import { BaseDTO } from "./baseDTO.model";

export interface PersonnelTitleFindFormResponseDTO extends BaseDTO {
    personnelTitleList?: AcPersonnelTitle[];
}