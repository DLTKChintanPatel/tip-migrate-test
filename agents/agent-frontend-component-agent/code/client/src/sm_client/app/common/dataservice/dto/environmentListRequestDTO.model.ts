import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface EnvironmentListRequestDTO extends BaseRequestDTO {
    environment?: string;
    environmentDesc?: string;
}