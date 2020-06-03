// LINT_TAG 26EE0EBA69ECE83D3BC1B2E0C32207EA0211182EB6F43E68F757D07B85063B01
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanDTO;

import java.util.List;


public class CaTaskPlanUpdateDTO extends BaseDTO{
    
    private String businessUnit;
    private long casn;
    private String loginId;
    private Integer escNotifyWfl;
    private String restrictTaskCompletion;
    private List<CaTaskPlanDTO> caTaskPlans;
    private List<String> letters;

    public String getRestrictTaskCompletion() {
        return restrictTaskCompletion;
    }

    public void setRestrictTaskCompletion(String restrictTaskCompletion) {
        this.restrictTaskCompletion = restrictTaskCompletion;
    }

    public Integer getEscNotifyWfl() {
        return escNotifyWfl;
    }

    public void setEscNotifyWfl(Integer escNotifyWfl) {
        this.escNotifyWfl = escNotifyWfl;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public List<String> getLetters() {
        return letters;
    }

    public void setLetters(List<String> letters) {
        this.letters = letters;
    }

    public List<CaTaskPlanDTO> getCaTaskPlans() {
        return caTaskPlans;
    }

    public void setCaTaskPlans(List<CaTaskPlanDTO> caTaskPlans) {
        this.caTaskPlans = caTaskPlans;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    @Override
		public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "CA Task Plan Update request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "CaTaskPlanUpdateDTO{" + "businessUnit=" + businessUnit + ", casn=" + casn + ", loginId=" + loginId + ", escNotifyWfl=" + escNotifyWfl + ", restrictTaskCompletion=" + restrictTaskCompletion + '}';
    }
                
}
