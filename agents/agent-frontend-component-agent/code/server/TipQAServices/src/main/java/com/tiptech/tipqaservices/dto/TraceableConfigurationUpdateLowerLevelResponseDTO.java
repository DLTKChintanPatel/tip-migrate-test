// LINT_TAG 9875E58ED6A63B557E55B799921A04091AF019385C1CF6DA06828EDFE374FDE5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.math.BigDecimal;
import java.util.List;

public class TraceableConfigurationUpdateLowerLevelResponseDTO extends BaseDTO {

    private String success;
    private String errorMessage;
    private BigDecimal ulRev;
    private SnUpperLevel snUpperLevel;
    private List<LowerConfigurationDTO> lowerConfigurationList;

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

    public List<LowerConfigurationDTO> getLowerConfigurationList() {
        return lowerConfigurationList;
    }

    public void setLowerConfigurationList(List<LowerConfigurationDTO> lowerConfigurationList) {
        this.lowerConfigurationList = lowerConfigurationList;
    }

    public SnUpperLevel getSnUpperLevel() {
        return snUpperLevel;
    }

    public void setSnUpperLevel(SnUpperLevel snUpperLevel) {
        this.snUpperLevel = snUpperLevel;
    }
}
