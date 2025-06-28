// LINT_TAG 8D2709D21A7F05C1031F6348D2A52A84568E2EFD979985F26886A644C4EDA12E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.math.BigDecimal;
import java.util.List;

public class TraceableConfigCustomDataRequestDTO extends BaseRequestDTO {
    private Long ulsn;
    private BigDecimal ulRev;
    private String screenName;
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
