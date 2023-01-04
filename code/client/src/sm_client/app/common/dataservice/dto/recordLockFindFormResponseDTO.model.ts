import { GLockFile } from "../domain/gLockFile.model";
import { BaseDTO } from "./baseDTO.model";



export interface RecordLockFindFormResponseDTO extends BaseDTO {
    lockFileList?: GLockFile[];
}