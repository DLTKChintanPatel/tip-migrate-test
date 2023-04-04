import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface UpdateDrillDownOperationsRequestDTO extends BaseRequestDTO {
    ulsn?: number;
    ulRev?: number;
    ulOperation?: string;
}