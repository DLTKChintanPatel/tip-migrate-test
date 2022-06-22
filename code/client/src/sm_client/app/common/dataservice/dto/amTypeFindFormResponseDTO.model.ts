import { BaseDTO } from "./baseDTO.model";
import { AmType } from '../domain/amType.model';

export interface AmTypeFindFormResponseDTO extends BaseDTO {
    auditTypeList?: (AmType)[];
}