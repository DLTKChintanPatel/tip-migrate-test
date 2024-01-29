// LINT_TAG 22F32152ABCD2E4D7F86FC55AD68C9443FD059C58393376759942FA7487B137E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.math.BigDecimal;
import java.util.List;

public class CustomElementTraceableConfigReqDTO extends BaseRequestDTO {
    private List<CustomElementDataDTO> customElementsData;
    private String loginId;
    private Long ulsn;
    private BigDecimal ulRev;
    private String screenName;

    public List<CustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<CustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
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
}
