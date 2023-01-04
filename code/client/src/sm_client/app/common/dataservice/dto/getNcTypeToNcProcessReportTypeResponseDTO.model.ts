import { BaseDTO } from '../dto/baseDTO.model';
import { GetNcTypeToNcProcessReportTypeDTO } from '../dto/getNcTypeToNcProcessReportTypeDTO.model';
export interface GetNcTypeToNcProcessReportTypeResponseDTO extends BaseDTO {
    ncTypeToNcProcessReportList?: GetNcTypeToNcProcessReportTypeDTO[];
}