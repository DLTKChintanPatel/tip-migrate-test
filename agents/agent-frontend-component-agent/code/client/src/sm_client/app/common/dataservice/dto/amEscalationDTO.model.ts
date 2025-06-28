import { BaseDTO } from "./baseDTO.model";


export interface AmEscalationDTO extends BaseDTO {
     amRecordPk?: number;
     amsn?: number;
     auditStatus?: string;
     auditType?: string;
     nextEscDate?: Date;
     lastEscLoginid?: string;
     businessUnit?: string;
}