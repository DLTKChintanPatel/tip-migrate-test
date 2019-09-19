// LINT_TAG 33819F896E66F3040B012F5D2FFD488C1D63ADCB9C22A26FB15A777391F4C0E7

package com.tiptech.tipqadatamodel.dto;


public class SFELowerLevelTransactMaterialGridDataRequestDTO extends BaseRequestDTO {
    private Long projectId;
    private Long taskId;
    private String planningGroup;
    private String warehouse;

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
}
