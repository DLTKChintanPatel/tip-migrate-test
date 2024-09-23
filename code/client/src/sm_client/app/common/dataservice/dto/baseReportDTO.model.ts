import { AmReportRequestDTO } from "./amReportRequestDTO.model";
import { CaReportRequestDTO } from "./caReportRequestDTO.model";
import { GtMasterReportRequestDTO } from "./gtMasterReportRequestDTO.model";
import { GtProcessReportRequestDTO } from "./gtProcessReportRequestDTO.model";
import { IpReportRequestDTO } from "./ipReportRequestDTO.model";
import { NcReportRequestDTO } from "./ncReportRequestDTO.model";
import { ReceivingInspectionRecordRequestDTO } from "./receivingInspectionRecordRequestDTO.model";

export interface BaseReportDTO {
    
   emailTo?: string;
   emailCc?: string;
   emailSubject?: string;
   emailBody?: string;
   emailClass?: string;
   businessUnit?: string;
   messageType?: string;
   emailFrom?: string;

   amProcessReport?: AmReportRequestDTO;
   caReportRequestDTO?: CaReportRequestDTO;
   gtProcessReportRequestDTO?: GtProcessReportRequestDTO;
   ipReportRequestDTO?: IpReportRequestDTO;
   ncReportRequestDTO?: NcReportRequestDTO;
   receivingInspectionRecordRequestDTO?: ReceivingInspectionRecordRequestDTO;
   gtMasterReportRequestDTO?: GtMasterReportRequestDTO;
}