import { GCharManagement } from "../domain/gCharManagement.model";
import { GCharMngmntPartNumRel } from "../domain/gCharMngmntPartNumRel.model";

export interface GCharMangMentQueryDTO extends GCharManagement {
    partNumber?: string;
    partRevision?: string;
    critRecordList?: string;
    gCharMngmntPartNumRel?: GCharMngmntPartNumRel;
}