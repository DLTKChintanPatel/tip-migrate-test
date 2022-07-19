import { BaseDTO } from "./baseDTO.model";
import { DmType } from "../domain/dmType.model";

export interface DmTypeListResponseDTO extends BaseDTO {
    dmTypeList?: (DmType)[];
}