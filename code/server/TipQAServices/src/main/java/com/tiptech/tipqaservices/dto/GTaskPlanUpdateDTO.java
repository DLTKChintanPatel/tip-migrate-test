// LINT_TAG C81FCE1192ADF70DBCDF2898330B7BB4AD412DCD343B6AF287999C042D185A3E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;


/**
 *
 * @author Dhaivat
 */
 public class GTaskPlanUpdateDTO {
    private String businessUnit;
    private long sn;
    private String moduleType;
    private String loginId;
    private String restrictTaskCompletion;
    @JsonProperty("gTaskPlans")
    private List<GTaskPlanDTO> gTaskPlans;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getSn() {
        return sn;
    }

    public void setSn(long sn) {
        this.sn = sn;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getRestrictTaskCompletion() {
        return restrictTaskCompletion;
    }

    public void setRestrictTaskCompletion(String restrictTaskCompletion) {
        this.restrictTaskCompletion = restrictTaskCompletion;
    }

    public List<GTaskPlanDTO> getGTaskPlans() {
        return gTaskPlans;
    }

    public void setGTaskPlans(List<GTaskPlanDTO> gTaskPlans) {
        this.gTaskPlans = gTaskPlans;
    }


    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) { //|| this.getSn() == 0 || isNull(this.getSn()) || this.getLetters() == null || this.getLineNumbers() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
                    //+ ":\nStock : " + getSn()
                    //+ ":\nStock : " + getLetters()
                    //+ ":\nStock : " + getLineNumbers();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
