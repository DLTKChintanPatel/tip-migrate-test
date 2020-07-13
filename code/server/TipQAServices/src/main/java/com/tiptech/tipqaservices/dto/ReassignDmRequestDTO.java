// LINT_TAG EF3841797D1345781F799E25C8120E30BB431A9E8AB9AECC6F188CF7D5CABA9C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author CSD5597
 */
public class ReassignDmRequestDTO {
    private String loginId;
    private String businessUnit;
    private long dmsn;
    private String newDmWhoResp;
    private String emailResp;

    public ReassignDmRequestDTO() {
    }

    public ReassignDmRequestDTO(String businessUnit, long dmsn, String newDmWhoResp) {
        this.businessUnit = businessUnit;
        this.dmsn = dmsn;
        this.newDmWhoResp = newDmWhoResp;
    }

    public String getEmailResp() {
        return emailResp;
    }

    public void setEmailResp(String emailResp) {
        this.emailResp = emailResp;
    }
    
    private String  comments;

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getNewDmWhoResp() {
        return newDmWhoResp;
    }

    public void setNewDmWhoResp(String newDmWhoResp) {
        this.newDmWhoResp = newDmWhoResp;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
       
        result = true;

        return result;
    }
}
