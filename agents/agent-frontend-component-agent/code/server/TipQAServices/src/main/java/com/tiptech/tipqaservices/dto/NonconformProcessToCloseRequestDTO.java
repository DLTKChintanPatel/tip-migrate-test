//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class NonconformProcessToCloseRequestDTO extends BaseDTO{
    
    private Long ncLineClsPk;
    private Long ncsn;
    private String businessUnit;
    private String masterBusinessUnit;
    private String closureText;
    private String isTextRevised; 
    private String loginId;
    private Long revision;
    private Long closeMtsn;
    private Long attachmentGrp;
    private String ncStatus;
    private String notifyAuthorWhenCls;
    private String ncWhoResp;
    private String ncInspector;


    public Long getNcLineClsPk() {
        return ncLineClsPk;
    }

    public void setNcLineClsPk(Long ncLineClsPk) {
        this.ncLineClsPk = ncLineClsPk;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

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

    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
        this.revision = revision;
    }

    public Long getCloseMtsn() {
        return closeMtsn;
    }

    public void setCloseMtsn(Long closeMtsn) {
        this.closeMtsn = closeMtsn;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNotifyAuthorWhenCls() {
        return notifyAuthorWhenCls;
    }

    public void setNotifyAuthorWhenCls(String notifyAuthorWhenCls) {
        this.notifyAuthorWhenCls = notifyAuthorWhenCls;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getNcInspector() {
        return ncInspector;
    }

    public void setNcInspector(String ncInspector) {
        this.ncInspector = ncInspector;
    }
    
    @Override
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
