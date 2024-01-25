// LINT_TAG 16CFD22455984F064F8906289547C3B32923F9CFFDF6F6213E866EB3AE434049
package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TcmFilteredWorkOrderBomRequestDTO extends BaseRequestDTO {
    Long projectId;
    Long taskId;
    String wareHouse;
    String planningGroup;
    String workOrder;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public String getWareHouse() {
        return wareHouse;
    }

    public void setWareHouse(String wareHouse) {
        this.wareHouse = wareHouse;
    }

    public String getPlanningGroup() {
        return planningGroup;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }
}
