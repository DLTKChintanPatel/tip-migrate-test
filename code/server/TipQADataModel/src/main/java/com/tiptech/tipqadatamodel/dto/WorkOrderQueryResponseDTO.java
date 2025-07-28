// LINT_TAG ABF0A5209D9D5895BB35214084C68F4C361C445216567094F6BE96D627FF4136
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class WorkOrderQueryResponseDTO extends BaseDTO{
    private List<WorkOrderQueryResult> workOrderQueryResult;
    private Long totalCount = 0L;

    public List<WorkOrderQueryResult> getWorkOrderQueryResult() {
        return workOrderQueryResult;
    }

    public void setWorkOrderQueryResult(List<WorkOrderQueryResult> workOrderQueryResult) {
        this.workOrderQueryResult = workOrderQueryResult;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }
}
