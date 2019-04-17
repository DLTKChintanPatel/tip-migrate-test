// LINT_TAG 852F7907EC2CDD5253A7D47E0FCD5E28E8345D2C9A69647EA649D25E5BFB8845
package com.tiptech.tipqadatamodel.dto;
// Generated Oct 27, 2015 7:59:27 AM by Hibernate Tools 4.3.1


public class RiSkipLotTmplListRequestDTO  extends BaseRequestDTO {

    private String partGroup;
    private Long skipFrequency;
    private Long overrideDays;
    private Long qualLotsReq;
    private String RStatus;
    
    public String getPartGroup() {
        return this.partGroup;
    }
    
    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }
    
    public Long getSkipFrequency() {
        return this.skipFrequency;
    }
    
    public void setSkipFrequency(Long skipFrequency) {
        this.skipFrequency = skipFrequency;
    }
    
    public Long getOverrideDays() {
        return this.overrideDays;
    }
    
    public void setOverrideDays(Long overrideDays) {
        this.overrideDays = overrideDays;
    }
    
    public Long getQualLotsReq() {
        return this.qualLotsReq;
    }
    
    public void setQualLotsReq(Long qualLotsReq) {
        this.qualLotsReq = qualLotsReq;
    }
    
    public String getRStatus() {
        return this.RStatus;
    }
    
    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
}


