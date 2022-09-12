// LINT_TAG 199FCFD4E6CC1D71E7B672B0EB46FCA0AEBB1560DA21E2F54DDC85BC6F8E2B83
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
