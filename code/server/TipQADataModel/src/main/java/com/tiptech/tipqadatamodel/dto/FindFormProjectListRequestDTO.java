/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class FindFormProjectListRequestDTO extends PaginationRequestDTO {

    private String businessUnit;
    private String rStatus;
    private String project;
    private String description;
    private String contract;
    private String priorityRating;
    private String appliesToFracas;
    private String contractType;
    private String useProgramToProject;
    private String programCode;

    public boolean isExportingData() {
        return exportingData;
    }

    public void setExportingData(boolean exportingData) {
        this.exportingData = exportingData;
    }

    private boolean fromContractFindForm;
    private boolean exportingData;

    public String getContractType() {
        return contractType;
    }

    public void setContractType(String contractType) {
        this.contractType = contractType;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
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

    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public String getUseProgramToProject() {
        return useProgramToProject;
    }

    public void setUseProgramToProject(String useProgramToProject) {
        this.useProgramToProject = useProgramToProject;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public boolean isFromContractFindForm() {
        return fromContractFindForm;
    }

    public void setFromContractFindForm(boolean fromContractFindForm) {
        this.fromContractFindForm = fromContractFindForm;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }


    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Find Form Project List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
