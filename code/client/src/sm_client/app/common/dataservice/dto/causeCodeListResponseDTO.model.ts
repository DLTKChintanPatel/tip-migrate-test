import { BaseDTO } from './baseDTO.model';
import { GCauseCodes } from '../domain/gCauseCodes.model';


export interface CauseCodeListResponseDTO extends BaseDTO {
    causeRecordList?: (GCauseCodes) [];
   
}