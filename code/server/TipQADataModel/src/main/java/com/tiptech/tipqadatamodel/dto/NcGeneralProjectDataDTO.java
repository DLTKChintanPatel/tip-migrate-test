// LINT_TAG 3F4700835F468F47C1CCB7D3C9C2681BE377120CFF5BAFDA28C00583547D5CA2

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class NcGeneralProjectDataDTO {
    private String project;
    private String contract;
    private String priorityRating;
    private String businessUnit;

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
