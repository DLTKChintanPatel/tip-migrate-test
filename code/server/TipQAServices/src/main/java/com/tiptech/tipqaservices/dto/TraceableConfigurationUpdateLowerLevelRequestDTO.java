// LINT_TAG 69EA18FBD8B99D0DF43E49F4D5AD6017DE32F6981CD9E392B8BC246F5265E30F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.math.BigDecimal;
import java.util.List;

public class TraceableConfigurationUpdateLowerLevelRequestDTO extends BaseDTO {

    private String businessUnit;
    private String loginId;
    private long ulsn;
    private BigDecimal ulRev;
    private List<LowerConfigurationDTO> lowerConfigurationList;
    private String allocationStatus;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public List<LowerConfigurationDTO> getLowerConfigurationList() {
        return lowerConfigurationList;
    }

    public void setLowerConfigurationList(List<LowerConfigurationDTO> lowerConfigurationDTOList) {
        this.lowerConfigurationList = lowerConfigurationDTOList;
    }

    public String getAllocationStatus() {
        return allocationStatus;
    }

    public void setAllocationStatus(String allocationStatus) {
        this.allocationStatus = allocationStatus;
    }
}
