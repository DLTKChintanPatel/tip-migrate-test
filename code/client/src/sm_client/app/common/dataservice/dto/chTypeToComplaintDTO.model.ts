import { ChTypeToComplaint } from '../domain/chTypeToComplaint.model';
export interface ChTypeToComplaintDTO extends ChTypeToComplaint {
    description?: string;
}