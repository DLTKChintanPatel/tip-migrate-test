import { BaseDTO } from "./baseDTO.model";
import { ChEnvironment } from "../domain/chEnvironment.model";

export interface EnvironmentListResponseDTO extends BaseDTO {
    environmentList?: (ChEnvironment)[];
}