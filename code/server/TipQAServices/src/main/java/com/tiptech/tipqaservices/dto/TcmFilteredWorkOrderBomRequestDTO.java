// LINT_TAG 12735E6545C940AFC949568F0CEDCEF3D3C7F0B8B47B0441B4729CC947D00E56
package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TcmFilteredWorkOrderBomRequestDTO extends BaseRequestDTO {
    Long projectId;
    Long taskId;
    String wareHouse;
    String planningGroup;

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
