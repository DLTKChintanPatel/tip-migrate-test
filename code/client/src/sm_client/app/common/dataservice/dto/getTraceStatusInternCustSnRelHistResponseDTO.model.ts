import {BaseDTO} from "./baseDTO.model";
import {GSerialAssignAudit} from "../domain/gSerialAssignAudit.model";
import {SnTransCurrAudit} from "../domain/snTransCurrAudit.model";
import {SnTransHistAudit} from "../domain/snTransHistAudit.model";

export interface GetTraceStatusInternCustSnRelHistResponseDTO extends BaseDTO{
      gSerialAssignAuditList ?: GSerialAssignAudit[];
      snTransCurrAuditList ?: SnTransCurrAudit [];
      snTransHistAuditList ?: SnTransHistAudit [];
}
