import { GProcessCode } from "../domain/gProcessCode.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface ProcessCodeUpdateRequestDTO extends BaseRequestDTO {
    processRecord?: GProcessCode;
    isNew?: boolean;
    isReativating?: boolean;
}