// LINT_TAG D808D979CD28E1188B1989A3F2936A894D4E4FB4178C5A0F083E8110B027824E
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;

public class FmeTaskPlanDTO extends FmeTaskPlan {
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