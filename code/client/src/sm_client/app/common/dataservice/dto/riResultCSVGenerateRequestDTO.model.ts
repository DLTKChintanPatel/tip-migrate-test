import { RiResultSerialDTO } from '../dto/riResultSerialDTO.model';
export interface RiResultCSVGenerateRequestDTO {
    receiverNum?: string;
    poNumber?: string;
    lineNumber?: number;
    partNumber?: string;
    partDesc?: string;
    partRevision?: string;
    supplier?: string;
    shelfLifeExpire?: Date;
    lotQty?: number;
    acceptedQty?: number;
    inspectedBy?: string;
    remarks?: string;
    siteCode?: string;
    wdsProject?: string;
    projectDesc?: string;
    dateCompleted?: Date;
    uom?: string;
    lotCode?: string;
    serialNumber?: string;
    serialList?: RiResultSerialDTO[];
}