import { BaseDTO } from '../dto/baseDTO.model';
import { AmRecord } from '../domain/amRecord.model';
import { AuditIdentificationResponseDTO } from '../dto/auditIdentificationResponseDTO.model';
import { AmAuditToComm } from '../domain/amAuditToComm.model';
import { AmAuditToPn } from '../domain/amAuditToPn.model';
import { AmAuditToPgrp } from '../domain/amAuditToPgrp.model';
import { AmAuditToProc } from '../domain/amAuditToProc.model';
import { CriteriaDetailsResponseDTO } from '../dto/criteriaDetailsResponseDTO.model';
export interface CreateOrUpdateAuditRequestDTO extends BaseDTO {
    amRecord?: AmRecord;
    isAuditUpdating?: boolean;
    isAuditCreating?: boolean;
    auditIdentificationData?: AuditIdentificationResponseDTO;
    amAuditToCommList?: AmAuditToComm[];
    amAuditToPnList?: AmAuditToPn[];
    amAuditToPartGrp?: AmAuditToPgrp[];
    amAuditToProcessCode?: AmAuditToProc[];
    userAcceptedAllWarnings?: boolean;
    criteriaDetailsResponseListDTO?: CriteriaDetailsResponseDTO[];
}