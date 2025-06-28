package com.tiptech.tipqadatamodel.dto;

public class IpSkipLotAuditTrailRequestDTO extends BaseRequestDTO {
    private long ipSkipLotPk;
    private String businessUnit;

    public long getIpSkipLotPk() {
        return ipSkipLotPk;
    }

    public void setIpSkipLotPk(long ipSkipLotPk) {
        this.ipSkipLotPk = ipSkipLotPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}