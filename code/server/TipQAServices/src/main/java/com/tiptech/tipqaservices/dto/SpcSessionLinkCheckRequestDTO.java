package com.tiptech.tipqaservices.dto;

public class SpcSessionLinkCheckRequestDTO {
    private String businessUnit;
    private Long modLinkSn;
    private String modLinkFrom;

    public String getBusinessUnit() { return businessUnit; }
    public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
    public Long getModLinkSn() { return modLinkSn; }
    public void setModLinkSn(Long modLinkSn) { this.modLinkSn = modLinkSn; }
    public String getModLinkFrom() { return modLinkFrom; }
    public void setModLinkFrom(String modLinkFrom) { this.modLinkFrom = modLinkFrom; }
}
