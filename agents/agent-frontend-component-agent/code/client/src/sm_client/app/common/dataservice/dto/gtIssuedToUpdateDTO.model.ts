import { BaseDTO } from "./baseDTO.model";

export interface GtIssuedToUpdateDTO extends BaseDTO {
    toolNum?: string;
    gtype?: string;
    toolNumStatus?: string;
    gtToolUsePk?: number;
    locationCode?: string;
    factoryCode?: string;
    workCenter?: string;
    workOrder?: string;
    programCode?: string;
    commentsOutText?: string;
    gtMasterPk?: number;
    location?: string;
}