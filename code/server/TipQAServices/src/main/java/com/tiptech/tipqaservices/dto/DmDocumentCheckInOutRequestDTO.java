// LINT_TAG 8DFB29FC054C1595B28E534E372141B3910A97385A912A9BBC0951ECAA5C6C20
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class DmDocumentCheckInOutRequestDTO {
    
    private long dmsn;
    private String businessUnit;
    private String loginId;
    private String agingComments;
    private boolean checkIn;
    private boolean checkOut;
    private boolean unCheckOut;
    private String filename;
    private byte[] attachment;

    public boolean isUnCheckOut() {
        return unCheckOut;
    }

    public void setUnCheckOut(boolean unCheckOut) {
        this.unCheckOut = unCheckOut;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAgingComments() {
        return agingComments;
    }

    public void setAgingComments(String agingComments) {
        this.agingComments = agingComments;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public boolean isCheckIn() {
        return checkIn;
    }

    public void setCheckIn(boolean checkIn) {
        this.checkIn = checkIn;
    }

    public boolean isCheckOut() {
        return checkOut;
    }

    public void setCheckOut(boolean checkOut) {
        this.checkOut = checkOut;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public byte[] getAttachment() {
        return attachment;
    }

    public void setAttachment(byte[] attachment) {
        this.attachment = attachment;
    }

}
