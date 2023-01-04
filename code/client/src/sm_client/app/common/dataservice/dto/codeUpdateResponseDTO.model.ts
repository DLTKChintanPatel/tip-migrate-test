import {BaseDTO} from "./baseDTO.model";
import {SrPCodeStatus} from "../domain/srPCodeStatus.model";
import {SrQICCodes} from "../domain/srQICCodes.model";
import {SrVendorType} from "../domain/srVendorType.model";
import {SrValidStatus} from "../domain/srValidStatus.model";
import {GAppClass} from "../domain/gAppClass.model";

export interface CodeUpdateResponseDTO extends BaseDTO {
    isSuccess?: boolean;
    srpCodeStatus?: SrPCodeStatus;
    srQICCodes?: SrQICCodes;
    srVendorType?: SrVendorType;
    srValidStatus?: SrValidStatus;
    gAppClass?: GAppClass;
}