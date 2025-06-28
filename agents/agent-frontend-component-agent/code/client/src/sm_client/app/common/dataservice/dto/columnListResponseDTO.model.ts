import { BaseDTO } from '../dto/baseDTO.model';
import { QFieldWithDBInfo } from '../dto/qFieldWithDBInfo.model';
export interface ColumnListResponseDTO extends BaseDTO {
    columnList?: QFieldWithDBInfo[];
}