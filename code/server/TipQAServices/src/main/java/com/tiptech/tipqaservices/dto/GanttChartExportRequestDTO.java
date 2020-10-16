// LINT_TAG FE9C7AAC8A02F01547E93C7F7F6EBB26E27588625D880E63F6FD9FF283A9F055
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;

import java.util.List;

public class GanttChartExportRequestDTO extends BaseRequestDTO {
    private List<GanttChartDataDTO> ganttChartTaskData;
    private List<LabelValuePairDTO> headerFields;
    private List<LabelValuePairDTO> footerFields;

    public List<GanttChartDataDTO> getGanttChartTaskData() {
        return ganttChartTaskData;
    }

    public void setGanttChartTaskData(List<GanttChartDataDTO> ganttChartTaskData) {
        this.ganttChartTaskData = ganttChartTaskData;
    }

    public List<LabelValuePairDTO> getHeaderFields() {
        return headerFields;
    }

    public void setHeaderFields(List<LabelValuePairDTO> headerFields) {
        this.headerFields = headerFields;
    }

    public List<LabelValuePairDTO> getFooterFields() {
        return footerFields;
    }

    public void setFooterFields(List<LabelValuePairDTO> footerFields) {
        this.footerFields = footerFields;
    }
}
