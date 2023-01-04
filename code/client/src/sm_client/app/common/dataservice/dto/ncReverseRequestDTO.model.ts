import { NcBaseDTO } from '../dto/ncBaseDTO.model';
export interface NcReverseRequestDTO extends NcBaseDTO {
    newNcStatus?: string;
    comments?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    clearNcWorkflow?: boolean;
    forceReassignTo?: string;
}