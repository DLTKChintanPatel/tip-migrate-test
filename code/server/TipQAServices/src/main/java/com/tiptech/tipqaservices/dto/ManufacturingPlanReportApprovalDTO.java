// LINT_TAG EF559DF3365FC2B0DFD3A05CF93D8C4AAEE11DC53A091B5846387AAE5CCD2599
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPlanAppr;
import java.util.Date;
import java.util.List;

public class ManufacturingPlanReportApprovalDTO {
    private String completedBy;
    private Date dateCompleted;
    private List<GPlanAppr> approvalList;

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
}
