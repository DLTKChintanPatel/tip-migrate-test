//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

public class NonconformanceTaskSaveRequestDTO extends BaseDTO{
    
    private Long tpsn;
    private Long ncsn;
    private Long ncTaskPlanPk;
    private String businessUnit;
    private String resultsText;
    private Boolean updateDateCompleted;
    private Boolean updateDateInspected;
    private String isResultTextRevised;
    private String taskComplete;
    private String completedBy;
    private String inspectComplete;
    private String inspectedBy;
    private Long attachGrpResult;
    private Boolean modifyDateCompleted;
    private Boolean modifyDateInspected;
    private String loginId;
    private String taskDesc;
    private String assignTo;
    private Long taskSequence;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateActionDue;

    public Long getTpsn() {
        return tpsn;
    }

    public void setTpsn(Long tpsn) {
        this.tpsn = tpsn;
    }
    
    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public Long getNcTaskPlanPk() {
        return ncTaskPlanPk;
    }

    public void setNcTaskPlanPk(Long ncTaskPlanPk) {
        this.ncTaskPlanPk = ncTaskPlanPk;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getResultsText() {
        return resultsText;
    }

    public void setResultsText(String resultsText) {
        this.resultsText = resultsText;
    }
    
    public Boolean getUpdateDateCompleted() {
        return updateDateCompleted;
    }

    public void setUpdateDateCompleted(Boolean updateDateCompleted) {
        this.updateDateCompleted = updateDateCompleted;
    }
    public Boolean getModifyDateCompleted() {
        return modifyDateCompleted;
    }

    public void setModifyDateCompleted(Boolean modifyDateCompleted) {
        this.modifyDateCompleted = modifyDateCompleted;
    }
    public Boolean getUpdateDateInspected() {
        return updateDateInspected;
    }

    public void setUpdateDateInspected(Boolean updateDateInspected) {
        this.updateDateInspected = updateDateInspected;
    }
    public Boolean getModifyDateInspected() {
        return modifyDateInspected;
    }

    public void setModifyDateInspected(Boolean modifyDateInspected) {
        this.modifyDateInspected = modifyDateInspected;
    }
    public String getIsResultTextRevised() {
        return isResultTextRevised;
    }

    public void setIsResultTextRevised(String isResultTextRevised) {
        this.isResultTextRevised = isResultTextRevised;


    }

    public String getTaskComplete() {
        return taskComplete;
    }

    public void setTaskComplete(String taskComplete) {
        this.taskComplete = taskComplete;
    }

    public String getCompletedBy() {
        return completedBy;
    }

    public void setCompletedBy(String completedBy) {
        this.completedBy = completedBy;
    }

    public String getInspectComplete() {
        return inspectComplete;
    }

    public void setInspectComplete(String inspectComplete) {
        this.inspectComplete = inspectComplete;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }

    public Long getAttachGrpResult() {
        return attachGrpResult;
    }
    public void setAttachGrpResult(Long attachGrpResult) {
        this.attachGrpResult = attachGrpResult;
    }
    public String getLoginId() {
        return loginId;
    }
    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getTaskDesc() {
        return taskDesc;
    }

    public void setTaskDesc(String description) {
        this.taskDesc = description;
    }

    public String getAssignTo() {
        return assignTo;
    }

    public void setAssignTo(String assignedTo) {
        this.assignTo = assignedTo;
    }

    public Long getTaskSequence() {
        return taskSequence;
    }

    public void setTaskSequence(Long taskSequence) {
        this.taskSequence = taskSequence;
    }

    public Date getDateActionDue() {
        return dateActionDue;
    }

    public void setDateActionDue(Date dateActionDue) {
        this.dateActionDue = dateActionDue;
    }
}
