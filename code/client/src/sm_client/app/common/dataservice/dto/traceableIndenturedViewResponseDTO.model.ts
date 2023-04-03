import { BaseDTO } from '../dto/baseDTO.model';
import { TraceableIndenturedTreeView } from '../dto/traceableIndenturedTreeView.model';
import { TraceableIndenturedChartView } from '../dto/traceableIndenturedChartView.model';
export interface TraceableIndenturedViewResponseDTO extends BaseDTO {
    traceableIndenturedTreeView?: TraceableIndenturedTreeView[];
    traceableIndenturedChartView?: TraceableIndenturedChartView;
}