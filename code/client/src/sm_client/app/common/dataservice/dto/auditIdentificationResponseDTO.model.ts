import { BaseDTO } from '../dto/baseDTO.model';
import { AmRecordAndDescriptionDTO } from '../dto/amRecordAndDescriptionDTO.model';
import { AmAuditToPgrpTabDTO } from '../dto/amAuditToPgrpTabDTO.model';
import { AmAuditToCommCodeTabDTO } from '../dto/amAuditToCommCodeTabDTO.model';
import { AmAuditToProcTabDTO } from '../dto/amAuditToProcTabDTO.model';
import { AmAuditToPartNumTabDTO } from '../dto/amAuditToPartNumTabDTO.model';
import { AmType } from '../domain/amType.model';
export interface AuditIdentificationResponseDTO extends BaseDTO {
    amRecord?: AmRecordAndDescriptionDTO;
    partGroupTabVisible?: boolean;
    commCodeTabVisible?: boolean;
    procCodeTabVisible?: boolean;
    partNumTabVisible?: boolean;
    objCommentText?: string;
    amAuditToPgrpTabDTO?: AmAuditToPgrpTabDTO[];
    amAuditToCommCodeTabDTO?: AmAuditToCommCodeTabDTO[];
    amAuditToProcTabDTO?: AmAuditToProcTabDTO[];
    amAuditToPartNumTabDTO?: AmAuditToPartNumTabDTO[];
    amType?: AmType;
    locationCodesList?: string[];
    factoryCodesList?: string[];
    fracasIdentifierList?: string[];
}