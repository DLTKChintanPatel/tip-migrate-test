import { BaseDTO } from '../dto/baseDTO.model';
import { AmAuditToPgrp } from '../domain/amAuditToPgrp.model';
export interface AmAuditToPartGroupSaveOrDeleteRequestDTO extends BaseDTO {
    amAuditToPartGrp?: AmAuditToPgrp[];
    amsn?: number;
}