import { BaseRequestDTO } from "./baseRequestDTO.model";
import { ChEnvironment } from "../domain/chEnvironment.model";

export interface EnvironmentUpdateRequestDTO extends BaseRequestDTO {
    environment?: ChEnvironment;
    isNew?: boolean;
    isReactivating?: boolean;
}