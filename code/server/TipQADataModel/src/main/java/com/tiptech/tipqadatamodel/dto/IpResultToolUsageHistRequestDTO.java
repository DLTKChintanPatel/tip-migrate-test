// LINT_TAG E8F090F9D340777FBE66329EE066CBE67EF5EABE6166AB4D494B796801CA64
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
