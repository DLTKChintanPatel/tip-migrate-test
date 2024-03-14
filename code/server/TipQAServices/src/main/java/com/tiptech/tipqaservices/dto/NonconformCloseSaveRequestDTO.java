//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class NonconformCloseSaveRequestDTO extends BaseDTO{
    
    private long ncLineClsPk;
    private long ncsn;
    private String businessUnit;
    private String closureText;
    private String isTextRevised; 
    private String loginId;
    private long revision;
    private long closeMtsn;
    private long attachmentGrp;
    private String ncWhoResp;

    public long getNcLineClsPk() {
        return ncLineClsPk;
    }

    public void setNcLineClsPk(long ncLineClsPk) {
        this.ncLineClsPk = ncLineClsPk;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getClosureText() {
        return closureText;
    }

    public void setClosureText(String closureText) {
        this.closureText = closureText;
    }

    public String getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public long getCloseMtsn() {
        return closeMtsn;
    }

    public void setCloseMtsn(long closeMtsn) {
        this.closeMtsn = closeMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }
    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }
    
    @Override
		public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getLoginId() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nLogin Id : " + getLoginId();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
