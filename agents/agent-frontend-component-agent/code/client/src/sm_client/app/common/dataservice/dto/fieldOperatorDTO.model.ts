import { BaseDTO } from '../dto/baseDTO.model';
export interface FieldOperatorDTO extends BaseDTO {
    displayKey?: string;
    opType?: string;
    template?: string;
    valueAllowed?: string;
    valueType?: string;
}