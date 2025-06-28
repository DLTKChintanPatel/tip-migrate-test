import { BaseDTO } from "./baseDTO.model";
import { QFieldDTO } from "./qFieldDTO.model";
import { QueryOperationDTO } from "./queryOperationDTO.model";

export interface QuerySetupResponseDTO extends BaseDTO {
    operations?: Array<QueryOperationDTO>;
    fields?: Array<QFieldDTO>;
    quickFields?: Array<QFieldDTO>;
    specialHandlingMaps: Map<string, string>;
}