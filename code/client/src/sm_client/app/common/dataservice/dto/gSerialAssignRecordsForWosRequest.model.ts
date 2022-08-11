import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GSerialAssignRecordsForWosRequest extends BaseRequestDTO {
    ncsn?: number;
}