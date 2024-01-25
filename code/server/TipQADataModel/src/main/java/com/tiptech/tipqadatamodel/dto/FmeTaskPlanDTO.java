// LINT_TAG 41BB50108CD1049A31E67C292EE7624515A6D99AD39AD3B0FBADE84B4E78E26D
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;

public class FmeTaskPlanDTO extends FmeTaskPlan {
    private String taskCompleting;
    private String taskReopening;
    private String existInDb;
    private int index;
    private String caStatus;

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
}