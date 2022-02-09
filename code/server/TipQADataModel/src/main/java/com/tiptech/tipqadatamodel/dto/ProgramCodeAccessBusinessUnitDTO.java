// LINT_TAG 5F106E05639F186C665BCEF8DBEBB1D012780E4BBCCE991DCD84425A6F643F3D
package com.tiptech.tipqadatamodel.dto;

public class ProgramCodeAccessBusinessUnitDTO {
    private String businessUnit;
    private String projectAccess;
    private String project;
    private String contract;
    private String priorityRating;
    public ProgramCodeAccessBusinessUnitDTO() {}

    public ProgramCodeAccessBusinessUnitDTO(Object[] row) {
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
