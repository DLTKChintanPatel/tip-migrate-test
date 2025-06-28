import { BaseRequestDTO } from "./baseRequestDTO.model";


export interface FailureModeListRequestDTO extends BaseRequestDTO{
    failureMode?: string;
}