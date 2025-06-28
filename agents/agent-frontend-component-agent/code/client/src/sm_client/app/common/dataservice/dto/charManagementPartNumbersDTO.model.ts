import { BaseDTO } from '../dto/baseDTO.model';
import { GCharMngmntPartNumRel } from '../domain/gCharMngmntPartNumRel.model';
export interface CharManagementPartNumbersDTO extends BaseDTO {
    partNumberList?: GCharMngmntPartNumRel[];
}