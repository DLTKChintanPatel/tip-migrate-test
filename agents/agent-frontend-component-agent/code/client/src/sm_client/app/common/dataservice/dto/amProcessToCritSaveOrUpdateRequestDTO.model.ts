import {BaseDTO} from "./baseDTO.model";
import {AmProcessToCrit} from "../domain/amProcessToCrit.model";

export interface AmProcessToCritSaveOrUpdateRequestDTO extends BaseDTO {
    auditProcessCodeToCommonCritList?: AmProcessToCrit[];
    processCode?: string;
    businessUnit?: string;
    parentBusinessUnit?: string;
    allowQueryLbuCodeMaint?: string;
    loginId?: string;
    activateCriterias?: boolean;
}