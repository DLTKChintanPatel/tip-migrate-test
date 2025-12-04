// LINT_TAG 43F271BC2901BECFDF073B6D8C25A8F9074280828E5DEFD28F1203EF107F3546
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FmeTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.Date;
import java.util.List;

public class FmeTaskPlanSaveRequestDTO extends BaseRequestDTO {
    private long fmesn;
    private String loginId;
    private String recordBusinessUnit;
    private List<FmeTaskPlanDTO> fmeTaskPlans;
    private String taskPlanComplete;
    private String taskPlanCompletedBy;
    private Date taskPlanDateCompleted;
    private String taskPlanReopening;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public List<FmeTaskPlanDTO> getFmeTaskPlans() {
        return fmeTaskPlans;
    }

    public void setFmeTaskPlans(List<FmeTaskPlanDTO> fmeTaskPlans) {
        this.fmeTaskPlans = fmeTaskPlans;
    }

    public String getRecordBusinessUnit() {
        return recordBusinessUnit;
    }

    public void setRecordBusinessUnit(String recordBusinessUnit) {
        this.recordBusinessUnit = recordBusinessUnit;
    }

    public String getTaskPlanComplete() {
        return taskPlanComplete;
    }

    public void setTaskPlanComplete(String taskPlanComplete) {
        this.taskPlanComplete = taskPlanComplete;
    }

    public String getTaskPlanCompletedBy() {
        return taskPlanCompletedBy;
    }

    public void setTaskPlanCompletedBy(String taskPlanCompletedBy) {
        this.taskPlanCompletedBy = taskPlanCompletedBy;
    }

    public Date getTaskPlanDateCompleted() {
        return taskPlanDateCompleted;
    }

    public void setTaskPlanDateCompleted(Date taskPlanDateCompleted) {
        this.taskPlanDateCompleted = taskPlanDateCompleted;
    }

    public String getTaskPlanReopening() {
        return taskPlanReopening;
    }

    public void setTaskPlanReopening(String taskPlanReopening) {
        this.taskPlanReopening = taskPlanReopening;
    }
}