// LINT_TAG B1A5F8F9A8E37272E67A7ED344D2B4134852FA60EE03882F5FDAFB560FC9D7D4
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

    public List<GanttChartDataDTO> getGanttChartTaskDataWithoutNull() {
        this.ganttChartTaskData.forEach(task -> task.handleNullValeusInTaskData());
        return this.ganttChartTaskData;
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
