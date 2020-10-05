// LINT_TAG 544AD88F6069484FA8175EA6172B8809EF1D4610BE920935E5C3AC19F77FFAFB
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;

public class ApqTaskPlanDTO extends ApqTaskPlan {
    private String taskCompleting;
    private String taskReopening;
    private String existInDb;
    private int index;
    private String taskPlanText;
    private String taskResultText;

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

    public String getTaskPlanText() {
        return taskPlanText;
    }

    public void setTaskPlanText(String taskPlanText) {
        this.taskPlanText = taskPlanText;
    }

    public String getTaskResultText() {
        return taskResultText;
    }

    public void setTaskResultText(String taskResultText) {
        this.taskResultText = taskResultText;
    }
}