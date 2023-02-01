import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GageRRAnalysisQueryRequestDTO extends BaseRequestDTO {
    session?: number;
    customer?: string;
    partNumber?: string;
    nominal?: number;
    tolerancePlus?: number;
    toleranceMinus?: number;
    gageNumber?: string;
    dateStartedFrom?: string;
    dateStartedTo?: string;
    performedBy?: string;
    toolFamily?: string;
}