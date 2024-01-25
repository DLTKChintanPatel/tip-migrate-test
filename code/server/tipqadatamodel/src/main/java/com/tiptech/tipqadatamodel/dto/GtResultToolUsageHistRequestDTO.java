// LINT_TAG 40D275A4935BC8423DB849BADCFD164733E3DFE98690A2C548068C34EA8C507E
package com.tiptech.tipqadatamodel.dto;

public class GtResultToolUsageHistRequestDTO extends BaseRequestDTO{
    private Long gtsn;
    private String businessUnit;

    public Long getGtsn() {
        return gtsn;
    }

    public void setGtsn(Long gtsn) {
        this.gtsn = gtsn;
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
