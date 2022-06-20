import {BaseDTO} from "./baseDTO.model";
import {LocationCodeResponseDTO} from "./locationCodeResponseDTO.model";
import {GLocationCodes} from "../domain/gLocationCodes.model";

export interface LocationCodeResponseListDTO extends BaseDTO{
    locationCodes?: LocationCodeResponseDTO [];
    locationCodesList?: GLocationCodes[];
    locationCodesStringList?: string [];
}