import { GLockFile } from "../domain/gLockFile.model";
import { BaseDTO } from "./baseDTO.model";

export interface RecordLockQueryResponseDTO extends BaseDTO {
    recordLockList?: (GLockFile)[];
}