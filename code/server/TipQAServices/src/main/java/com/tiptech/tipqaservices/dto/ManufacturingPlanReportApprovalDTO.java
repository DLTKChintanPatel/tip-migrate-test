// LINT_TAG F092276022435B9D2172651A1EE6B1886253A8E06A6DBD0580C0F4FDF1447E57
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPlanAppr;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

public class ManufacturingPlanReportApprovalDTO {
    private String completedBy;
    private Date dateCompleted;
    private List<GPlanAppr> approvalList;
    private List<Object> oneEmptyRecord;

    public ManufacturingPlanReportApprovalDTO() {
        // to show a section without passing datasource
        oneEmptyRecord = new ArrayList<>();
        oneEmptyRecord.add(new Object());
    }

    public String getCompletedBy() {
        return completedBy;
    }

    public void setCompletedBy(String completedBy) {
        this.completedBy = completedBy;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public List<GPlanAppr> getApprovalList() {
        return approvalList;
    }

    public void setApprovalList(List<GPlanAppr> approvalList) {
        this.approvalList = approvalList;
    }

    public List<Object> getOneEmptyRecord() {
        return oneEmptyRecord;
    }

    public void setOneEmptyRecord(List<Object> oneEmptyRecord) {
        this.oneEmptyRecord = oneEmptyRecord;
    }
}
