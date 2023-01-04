import { Nonconform } from "../domain/nonconform.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface SaveEscalationDataRequestDTO extends BaseRequestDTO {
    nonconform?: Nonconform;
    ncType?: string;
    ncnumber?: string;
    nextEscDate?: string;
    selectedNcStatus?: string[];
    businessUnit?: string;
}