import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface SpcMachineListRequestDTO extends BaseRequestDTO{
    machine?: string;
    machineDesc?: string;
    RStatus?: string;
    businessUnit?: string;
    queryLbu?: boolean;
}