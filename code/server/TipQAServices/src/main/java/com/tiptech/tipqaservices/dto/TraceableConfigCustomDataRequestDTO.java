// LINT_TAG C91AD4BD5C232E9D28C3736A0AB133B3D5DE66E2F4BECE6C08C5DF77D85BB331
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.math.BigDecimal;
import java.util.List;

public class TraceableConfigCustomDataRequestDTO extends BaseDTO {
    private List<Long> upperLevelElementIdList;
    private Long ulsn;
    private BigDecimal ulRev;
    private String screenName;
    private String businessUnit;

    public List<Long> getUpperLevelElementIdList() {
        return upperLevelElementIdList;
    }

    public void setUpperLevelElementIdList(List<Long> upperLevelElementIdList) {
        this.upperLevelElementIdList = upperLevelElementIdList;
    }

    public Long getUlsn() {
        return ulsn;
    }

    public void setUlsn(Long ulsn) {
        this.ulsn = ulsn;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
