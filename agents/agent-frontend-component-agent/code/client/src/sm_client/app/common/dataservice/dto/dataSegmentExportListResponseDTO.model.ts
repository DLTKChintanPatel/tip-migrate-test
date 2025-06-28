import { BaseDTO } from '../dto/baseDTO.model';
import { DataSegmentExportDTO } from '../dto/dataSegmentExportDTO.model';
export interface DataSegmentExportListResponseDTO extends BaseDTO {
    dataSegmentListing?: DataSegmentExportDTO[];
}