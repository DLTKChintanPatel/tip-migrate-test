import { GCharManagement } from "../domain/gCharManagement.model";

export interface GCharMangMentQueryDTO extends GCharManagement {
    partNumber?: string;
    partRevision?: string;
    critRecordList?: string;
}