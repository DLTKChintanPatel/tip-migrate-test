import { GtType } from "../domain/gtType.model";
import { BaseDTO } from "./baseDTO.model";

export interface GtTypeRespDTO extends BaseDTO {
     gtType?: GtType;
}