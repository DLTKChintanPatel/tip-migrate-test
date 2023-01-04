import { BaseDTO } from "./baseDTO.model";
import { RskRecord } from "../domain/rskRecord.model";

export interface RskListForEscResponseDTO extends BaseDTO {
    rskList?: (RskRecord)[];
}