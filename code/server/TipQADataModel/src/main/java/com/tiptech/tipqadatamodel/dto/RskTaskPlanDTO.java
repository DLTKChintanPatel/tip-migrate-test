// LINT_TAG F03337211E8921B4AE95D478166858D32A5A1F4E5BBD437F099FF3C53497A47B
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskTaskPlan;

public class RskTaskPlanDTO extends RskTaskPlan {
    private String taskCompleting;
    private String taskReopening;
    private String existInDb;
    private int index;
    private String caStatus;
    private String taskPlanText;
    private Long taskPlanMtsnToDelete;

    public String getTaskCompleting() {
        return taskCompleting;
    }

    public void setTaskCompleting(String taskCompleting) {
        this.taskCompleting = taskCompleting;
    }

    public String getTaskReopening() {
        return taskReopening;
    }

    public void setTaskReopening(String taskReopening) {
        this.taskReopening = taskReopening;
    }

    public String getExistInDb() {
        return existInDb;
    }

    public void setExistInDb(String existInDb) {
        this.existInDb = existInDb;
    }

    public int getIndex() {
        return index;
    }

    public void setIndex(int index) {
        this.index = index;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getTaskPlanText() {
        return taskPlanText;
    }

    public void setTaskPlanText(String taskPlanText) {
        this.taskPlanText = taskPlanText;
    }

    public Long getTaskPlanMtsnToDelete() {
        return taskPlanMtsnToDelete;
    }

    public void setTaskPlanMtsnToDelete(Long taskPlanMtsnToDelete) {
        this.taskPlanMtsnToDelete = taskPlanMtsnToDelete;
    }
}