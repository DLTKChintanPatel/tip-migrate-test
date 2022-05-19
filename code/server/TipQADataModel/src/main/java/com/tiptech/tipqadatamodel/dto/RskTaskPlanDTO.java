// LINT_TAG CE4AA273DBE392491CAE1D6BE24B5D551136C967A505D9DAC980405C89ACC41A
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskTaskPlan;

public class RskTaskPlanDTO extends RskTaskPlan {
    private String taskCompleting;
    private String taskReopening;
    private String existInDb;
    private int index;
    private String caStatus;
    private String taskPlanText;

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
}