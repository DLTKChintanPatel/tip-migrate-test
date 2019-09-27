// LINT_TAG BB81E2DF5193F6ED4A3D56D10CE44E19077A29FE1EAF134DC25BAD52D4254740

package com.tiptech.tipqadatamodel.dto;


public class SFELowerLevelTransactMaterialGridDataRequestDTO extends BaseRequestDTO {
    private Long projectId;
    private Long taskId;
    private String planningGroup;
    private String warehouse;
    private String partNumber;

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public Long getProjectId() {
        return projectId;
    }

    public Long getTaskId() {
        return taskId;
    }

    public String getPlanningGroup() {
        return planningGroup;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    @Override
    public String toString() {
        return "SFELowerLevelTransactMaterialGridDataRequestDTO{" + "projectId=" + projectId + ", taskId=" + taskId + ", planningGroup=" + planningGroup + ", warehouse=" + warehouse + ", partNumber=" + partNumber + '}';
    }
    
    
}
