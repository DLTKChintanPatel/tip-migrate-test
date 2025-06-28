import { BaseDTO } from '../dto/baseDTO.model';
import { StandardToolUsedObj } from '../dto/standardToolUsedObj.model';
export interface StandardToolUsedResponseList extends BaseDTO {
    standardToolUsedList?: StandardToolUsedObj[];
}