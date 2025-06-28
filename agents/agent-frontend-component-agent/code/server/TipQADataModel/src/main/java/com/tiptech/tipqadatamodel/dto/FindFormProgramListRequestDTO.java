// LINT_TAG 12CD84BD0DFF5602513D5F464E37AFB21F606BD0FF23DE7EE8D66A0086157866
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
public class FindFormProgramListRequestDTO extends BaseRequestDTO {

    private String description;
    private String programCode;
    private String appliesToFracas;
    private String useContractToProgram;
    private String contract;
    private String useProjectToProgram;
    private String project;
    private String useChTypeToProgram;
    private String chType;

    private boolean ignoreLikeOp;
   
    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getUseContractToProgram() {
        return useContractToProgram;
    }

    public void setUseContractToProgram(String useContractToProgram) {
        this.useContractToProgram = useContractToProgram;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getUseProjectToProgram() {
        return useProjectToProgram;
    }

    public void setUseProjectToProgram(String useProjectToProgram) {
        this.useProjectToProgram = useProjectToProgram;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getUseChTypeToProgram() {
        return useChTypeToProgram;
    }

    public void setUseChTypeToProgram(String useChTypeToProgram) {
        this.useChTypeToProgram = useChTypeToProgram;
    }

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }

    public boolean isIgnoreLikeOp() {
        return ignoreLikeOp;
    }

    public void setIgnoreLikeOp(boolean ignoreLikeOp) {
        this.ignoreLikeOp = ignoreLikeOp;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Find Form Program List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
