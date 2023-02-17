import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CharManagementQueryRequestDTO extends BaseRequestDTO {
    drawingNo?: string;
    drawingRev?: string;
    partNumber?: string;
    partRevision?: string;
    supplier?: string;
    siteCode?: string;
    customerNumber?: string;
    manufacturer?: string;
    poNumber?: string;
    poLine?: number;
    operationCode?: string;
    stepOrder?: number;
    processCode?: string;
    critStatus?: string;
    critDesc?: string;
    uomType?: string;
    units2?: string;
    isComplete?: string;
    stepOrderSub?: number;
    critCode?: string;
    refLocation?: string;
}