// LINT_TAG 9326467EEC5C36E552FA5015EB01006833D0C1C445C2A70EAE0FCE66CD922B53
package com.tiptech.tipqadatamodel.dto;

public class IpResultToolUsageHistRequestDTO extends BaseRequestDTO{
    private Long ipsn;
    private String businessUnit;

    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
