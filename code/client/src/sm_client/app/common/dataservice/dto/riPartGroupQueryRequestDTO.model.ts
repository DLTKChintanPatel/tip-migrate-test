import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface RiPartGroupQueryRequestDTO extends BaseRequestDTO{
    partGroupDesc?: string;
    partGroup?: string;
    RStatus?:string;
    clauseCode?:string;
}
