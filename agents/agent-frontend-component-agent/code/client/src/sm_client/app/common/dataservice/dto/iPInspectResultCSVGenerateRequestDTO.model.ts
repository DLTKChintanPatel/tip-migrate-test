import { IPInspectResultSerialDTO } from '../dto/iPInspectResultSerialDTO.model';
export interface IPInspectResultCSVGenerateRequestDTO {
    workOrder?: string;
    partNumber?: string;
    partDesc?: string;
    lotQty?: number;
    qtyAccepted?: number;
    loginId?: string;
    remarks?: string;
    etiHours?: string;
    modifications?: string;
    serialList?: IPInspectResultSerialDTO[];
}