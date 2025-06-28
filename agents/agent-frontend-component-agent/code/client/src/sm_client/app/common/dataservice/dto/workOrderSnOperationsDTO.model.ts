import { SnOperationsDTO } from '../dto/snOperationsDTO.model';
export interface WorkOrderSnOperationsDTO {
    serialNum?: string;
    operationList?: SnOperationsDTO[];
}