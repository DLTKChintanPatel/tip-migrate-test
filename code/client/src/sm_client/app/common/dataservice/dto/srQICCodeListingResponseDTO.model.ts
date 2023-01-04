import {BaseDTO} from "./baseDTO.model";
import {SrQICCodes} from "../domain/srQICCodes.model";

export interface SrQICCodeListingResponseDTO extends BaseDTO{
    srQICCodeList?: SrQICCodes[];
}