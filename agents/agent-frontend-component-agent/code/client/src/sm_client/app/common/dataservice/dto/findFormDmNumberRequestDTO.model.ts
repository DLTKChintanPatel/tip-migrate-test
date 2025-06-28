import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FindFormDmNumberRequestDTO extends BaseRequestDTO{
    dmsn?: number;
    docTitle?: string;
    dmCategory?: string;
    dmTypeCode?: string;
    dmReferenceDoc?: string;
    factoryCode?: string;
    location?: string;
    keyword?: string;
    dmStatus?: string;
    filterNullCmRecordPk?: boolean;
}