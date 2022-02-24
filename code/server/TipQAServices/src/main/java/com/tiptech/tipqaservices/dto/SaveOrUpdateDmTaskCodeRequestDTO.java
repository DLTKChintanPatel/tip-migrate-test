// LINT_TAG F9991CBFE7FD680BBA214BC22EF336B023933C55C0264E99FCC4AC6DE524F354

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SaveOrUpdateDmTaskCodeRequestDTO extends BaseRequestDTO{
    private GTaskCode gTaskCode;
    private boolean taskPlanUpdated;
    private String taskPlanText;
    
    private boolean isNew;
    private boolean isDeleting;
    private boolean isReactivating;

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

    public boolean isIsReactivating() { return isReactivating;}

    public void setIsReactivating(boolean reactivating) { isReactivating = reactivating;}

}
