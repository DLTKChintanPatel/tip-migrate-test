package com.tiptech.tipqaweb.dto;

import java.math.BigDecimal;
import java.util.List;

public class TraceableConfigurationApplyChangesResponseDTO extends BaseDTO {

    private String success;
    private String errorMessage;
    private BigDecimal ulRev;
    private long ulConfigMTSN;
    private String whoModified;
    private List<LowerConfigurationDTO> LowerConfigurationDTOList;

    public String getSuccess() {
        return success;
    }

    public void setSuccess(String success) {
        this.success = success;
    }

    public String getErrorMessage() {
        return errorMessage;
    }

    public void setErrorMessage(String errorMessage) {
        this.errorMessage = errorMessage;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public long getUlConfigMTSN() {
        return ulConfigMTSN;
    }

    public void setUlConfigMTSN(long ulConfigMTSN) {
        this.ulConfigMTSN = ulConfigMTSN;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public List<LowerConfigurationDTO> getLowerConfigurationDTOList() {
        return LowerConfigurationDTOList;
    }

    public void setLowerConfigurationDTOList(List<LowerConfigurationDTO> LowerConfigurationDTOList) {
        this.LowerConfigurationDTOList = LowerConfigurationDTOList;
    }

}
