import { BaseDTO } from "./baseDTO.model";
import { FindFormDmNumberRecordDTO } from "./findFormDmNumberRecordDTO.model";


export interface FindFormDmNumberResponseDTO extends BaseDTO{
    dmDocumentList?: FindFormDmNumberRecordDTO [];
}