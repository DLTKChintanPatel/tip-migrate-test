import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GanttChartDataDTO } from '../dto/ganttChartDataDTO.model';
import { LabelValuePairDTO } from '../dto/labelValuePairDTO.model';
export interface GanttChartExportRequestDTO extends BaseRequestDTO {
    ganttChartTaskData?: GanttChartDataDTO[];
    headerFields?: LabelValuePairDTO[];
    footerFields?: LabelValuePairDTO[];
}