import { BaseDTO } from '../dto/baseDTO.model';
import { RiMasterQueryResultRecordDTO } from '../dto/riMasterQueryResultRecordDTO.model';
export interface RiMasterQueryResultDTO extends BaseDTO {
    riMasterRelationList?: RiMasterQueryResultRecordDTO[];
}