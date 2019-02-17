// LINT_TAG 111DB6423428B3088966727A18307EFF2E2B5107795854606169576FCCBC44F6

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SaveOrUpdateDmTaskCodeRequestDTO extends BaseRequestDTO{
    private GTaskCode gTaskCode;
    private boolean taskPlanUpdated;
    private String taskPlanText;
    
    private boolean isNew;
    private boolean isDeleting;

    public GTaskCode getGTaskCode() {
        return gTaskCode;
    }
    
    public boolean isTaskPlanUpdated() {
        return taskPlanUpdated;
    }

    public void setTaskPlanUpdated(boolean taskPlanUpdated) {
        this.taskPlanUpdated = taskPlanUpdated;
    }

    public void setGTaskCode(GTaskCode gTaskCode) {
        this.gTaskCode = gTaskCode;
    }
    
    public String getTaskPlanText() {
        return taskPlanText;
    }

    public void setTaskPlanText(String taskPlanText) {
        this.taskPlanText = taskPlanText;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

}
