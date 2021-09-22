// LINT_TAG 9ACC1CD6C7E7C94B043C92D4BB5C19E837FF2A8FEBAC5F23F402336D3C9274CF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.math.BigDecimal;
import java.util.List;

public class TraceableConfigCustomDataRequestDTO extends BaseDTO {
    private Long ulsn;
    private BigDecimal ulRev;
    private String screenName;
    private String businessUnit;
    private List<Long> upperLevelElementIdList;
    private List<Long> lowerLevelElementIdList;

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

    public List<Long> getUpperLevelElementIdList() {
        return upperLevelElementIdList;
    }

    public void setUpperLevelElementIdList(List<Long> upperLevelElementIdList) {
        this.upperLevelElementIdList = upperLevelElementIdList;
    }

    public List<Long> getLowerLevelElementIdList() {
        return lowerLevelElementIdList;
    }

    public void setLowerLevelElementIdList(List<Long> lowerLevelElementIdList) {
        this.lowerLevelElementIdList = lowerLevelElementIdList;
    }
}
