//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TaskPlanDataDTO;
import java.util.List;

public class NonconformanceTaskLoadResponseDTO extends BaseDTO{
    
    private List<String> skillLevels;
    private List<TaskPlanDataDTO> taskPlanData;
    private List<String> approvalGroups;
    
    public List<String> getSkillLevels() {
        return skillLevels;
    }

    public void setSkillLevels(List<String> skillLevels) {
        this.skillLevels = skillLevels;
    }
    
    public List<TaskPlanDataDTO> getTaskPlanData() {
        return taskPlanData;
    }

    public void setTaskPlanData(List<TaskPlanDataDTO> taskPlanData) {
        this.taskPlanData = taskPlanData;
    }

    public List<String> getApprovalGroups() {
        return approvalGroups;
    }

    public void setApprovalGroups(List<String> approvalGroups) {
        this.approvalGroups = approvalGroups;
    }

}
