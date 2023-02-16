import { BaseDTO } from '../dto/baseDTO.model';
import { AmAuditToPn } from '../domain/amAuditToPn.model';
export interface AmAuditToPartNumberSaveOrDeleteRequestDTO extends BaseDTO {
    amAuditToPnList?: AmAuditToPn[];
    amsn?: number;
}