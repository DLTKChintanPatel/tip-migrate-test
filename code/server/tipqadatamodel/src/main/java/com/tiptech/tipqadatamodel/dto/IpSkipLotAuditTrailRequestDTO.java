package com.tiptech.tipqadatamodel.dto;

public class IpSkipLotAuditTrailRequestDTO extends BaseRequestDTO {
    private String ipSkipLotPk;
    private String businessUnit;

    public String getIpSkipLotPk() {
        return ipSkipLotPk;
    }

    public void setIpSkipLotPk(String ipSkipLotPk) {
        this.ipSkipLotPk = ipSkipLotPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}