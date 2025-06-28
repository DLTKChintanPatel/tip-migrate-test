// LINT_TAG FA2A5AEAAB3DBBA1010184F153480E71F450EEAFE9E3FEC5F028249B4A931D0F
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GTaskPlan;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GTaskLoadResponseDTO extends BaseDTO{
    private List<GTaskPlan> taskPlanData;
    private List<String> approvalGroups;
    
    public List<GTaskPlan> getTaskPlanData() {
        return taskPlanData;
    }

    public void setTaskPlanData(List<GTaskPlan> taskPlanData) {
        this.taskPlanData = taskPlanData;
    }

    public List<String> getApprovalGroups() {
        return approvalGroups;
    }

    public void setApprovalGroups(List<String> approvalGroups) {
        this.approvalGroups = approvalGroups;
    }

}
