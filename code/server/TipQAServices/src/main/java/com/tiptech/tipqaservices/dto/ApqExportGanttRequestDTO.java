// LINT_TAG FE9C7AAC8A02F01547E93C7F7F6EBB26E27588625D880E63F6FD9FF283A9F055
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ApqExportGanttRequestDTO extends BaseRequestDTO {
    private List<ApqGanttChartDTO> ganttChartTaskData;
    private long apqsn;

    public List<ApqGanttChartDTO> getGanttChartTaskData() {
        return ganttChartTaskData;
    }

    public void setGanttChartTaskData(List<ApqGanttChartDTO> ganttChartTaskData) {
        this.ganttChartTaskData = ganttChartTaskData;
    }

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
    }
}
