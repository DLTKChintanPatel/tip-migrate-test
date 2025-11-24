import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SFEInstructionDataRequestDTO extends BaseRequestDTO {
    operationCode?: string;
    partNumber?: string;
    partRevision?: string;
    workOrder?: string;
    stepOrder?: number;
    subStepOrder?: number;
    rStatus?: string;
    specInstSn?: number;
    includeAllRevision?: boolean;
    businessUnit?: string;
    specInstRev?: number;
    routeCode?: string;
    routeNumber?: number;
    planNumber?: number;
    planRevision?: number;
    routingRevision?: string;  // TFS-2506375: Renamed from mrpRouteRev
    alternate?: string;
    isFromSFEInstruction?: boolean;
    operator?: string;
    opcodeRevision?: number;
    changeEventNumber?: number;
    checkChangeEventNumber?: boolean;
    goperationHistPk?: number;
    ignoreTransHistRelation?: boolean;
    gOperationPk?: number;
}