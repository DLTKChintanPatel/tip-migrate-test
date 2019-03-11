// LINT_TAG B4855504E6A6BD2DD7A44A52998162D3BCB26780603408AD4FD4BE53D470823B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
 public class NcTaskPlanUpdateDTO {
    private String businessUnit;
    private long ncsn;
    private String loginId;
    private String restrictTaskCompletion;
    private List<NcTaskPlanDTO> ncTaskPlans;
    private List<String> letters;
    private long[] lineNumbers;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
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

    public List<NcTaskPlanDTO> getNcTaskPlans() {
        return ncTaskPlans;
    }

    public void setNcTaskPlans(List<NcTaskPlanDTO> ncTaskPlans) {
        this.ncTaskPlans = ncTaskPlans;
    }

    public List<String> getLetters() {
        return letters;
    }

    public void setLetters(List<String> letters) {
        this.letters = letters;
    }

    public long[] getLineNumbers() {
        return lineNumbers;
    }

    public void setLineNumbers(long[] lineNumbers) {
        this.lineNumbers = lineNumbers;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) { //|| this.getNcsn() == 0 || isNull(this.getNcsn()) || this.getLetters() == null || this.getLineNumbers() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
                    //+ ":\nStock : " + getNcsn()
                    //+ ":\nStock : " + getLetters()
                    //+ ":\nStock : " + getLineNumbers();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
