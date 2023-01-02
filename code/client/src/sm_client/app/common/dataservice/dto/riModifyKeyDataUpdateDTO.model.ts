import { BaseDTO } from '../dto/baseDTO.model';
export interface RiModifyKeyDataUpdateDTO extends BaseDTO {
    oldSerialNum?: string;
    newSerialNum?: string;
}