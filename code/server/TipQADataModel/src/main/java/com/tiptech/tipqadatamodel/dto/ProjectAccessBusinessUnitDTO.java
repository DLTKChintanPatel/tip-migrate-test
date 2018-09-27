// LINT_TAG 2FCA2D9269D6F457B5D6F7D36D3E8B3BD8D2D2762DDBEA8A07727B1E2F42506E
package com.tiptech.tipqadatamodel.dto;

public class ProjectAccessBusinessUnitDTO {
    private String businessUnit;
    private String projectAccess;
    private String project;
    private String contract;
    private String priorityRating;

    public ProjectAccessBusinessUnitDTO() {}

    public ProjectAccessBusinessUnitDTO(Object[] row) {
        this.businessUnit = (String) row[0];
        this.projectAccess = (String) row[1];
        this.project = (String) row[2];
        this.contract = (String) row[3];
        this.priorityRating = (String) row[4];
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getProjectAccess() {
        return projectAccess;
    }

    public void setProjectAccess(String projectAccess) {
        this.projectAccess = projectAccess;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }
}
