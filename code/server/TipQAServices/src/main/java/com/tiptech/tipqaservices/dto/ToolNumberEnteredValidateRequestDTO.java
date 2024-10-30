package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import java.util.List;

public class ToolNumberEnteredValidateRequestDTO extends UserLoginResponseDTO{
    private String toolNum;
    private List<GSkillsToEmp> skillsToEmpList;
    private String gageValidate;
    private Boolean preventInactiveRecords;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public List<GSkillsToEmp> getSkillsToEmpList() {
        return skillsToEmpList;
    }

    public void setSkillsToEmpList(List<GSkillsToEmp> skillLevels) {
        this.skillsToEmpList = skillLevels;
    }

    public String getGageValidate() {
        return gageValidate;
    }

    public void setGageValidate(String gageValidate) {
        this.gageValidate = gageValidate;
    }

    public Boolean getPreventInactiveRecords() {
        return preventInactiveRecords;
    }

    public void setPreventInactiveRecords(Boolean preventInactiveRecords) {
        this.preventInactiveRecords = preventInactiveRecords;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getToolNum() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nTool Number : " + getToolNum();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
