//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import java.util.List;

public class NonconformanceTaskLoadRequestDTO {
    private String businessUnit;
    private String masterBusinessUnit;
    private String loginId;
    private Long ncsn;
    private String ncLetter;
    private List<String> ncLetterList;
    private String fromSQM;
    private long[] lineNumber;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }
    public String getNcLetter() {
        return ncLetter;
    }
    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public List<String> getNcLetterList() {
        return ncLetterList;
    }

    public void setNcLetterList(List<String> ncLetterList) {
        this.ncLetterList = ncLetterList;
    }

    public String getFromSQM() {
        return fromSQM;
    }

    public void setFromSQM(String fromSQM) {
        this.fromSQM = fromSQM;
    }

    public long[] getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long[] lineNumber) {
        this.lineNumber = lineNumber;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Nonconformance Task Load request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
    
}
