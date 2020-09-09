// LINT_TAG CF428CD32FC71EED7B168BF15D6B275E901E97B5839054E63AB5A723C77BD47F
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
    private boolean performActionBasedOnSetup = false;

    public NcTaskPlanUpdateDTO(String businessUnit, long ncsn, String loginId, List<String> letters, long[] lineNumbers) {
        this.businessUnit = businessUnit;
        this.ncsn = ncsn;
        this.loginId = loginId;
        this.letters = letters;
        this.lineNumbers = lineNumbers;
    }

    public NcTaskPlanUpdateDTO(String businessUnit, long ncsn, String loginId, String restrictTaskCompletion, List<NcTaskPlanDTO> ncTaskPlans, List<String> letters, long[] lineNumbers) {
        this.businessUnit = businessUnit;
        this.ncsn = ncsn;
        this.loginId = loginId;
        this.restrictTaskCompletion = restrictTaskCompletion;
        this.ncTaskPlans = ncTaskPlans;
        this.letters = letters;
        this.lineNumbers = lineNumbers;
    }

    public NcTaskPlanUpdateDTO() {
    }
    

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

    public boolean isPerformActionBasedOnSetup() {
        return performActionBasedOnSetup;
    }

    public void setPerformActionBasedOnSetup(boolean performActionBasedOnSetup) {
        this.performActionBasedOnSetup = performActionBasedOnSetup;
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
