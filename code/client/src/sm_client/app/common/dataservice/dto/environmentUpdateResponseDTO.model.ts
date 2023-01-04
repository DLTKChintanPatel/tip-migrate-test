import { BaseDTO } from "./baseDTO.model";
import { ChEnvironment } from "../domain/chEnvironment.model";

export interface EnvironmentUpdateResponseDTO extends BaseDTO {
    environment?: ChEnvironment;
}