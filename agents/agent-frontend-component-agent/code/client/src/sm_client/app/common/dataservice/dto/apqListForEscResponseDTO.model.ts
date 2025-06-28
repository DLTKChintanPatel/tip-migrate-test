import {BaseDTO} from './baseDTO.model';
import { ApqRecord } from '../domain/apqRecord.model';



export interface ApqListForEscResponseDTO  extends BaseDTO {
    apqList?: ApqRecord[];
}