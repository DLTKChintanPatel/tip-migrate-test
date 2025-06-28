package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.math.BigDecimal;
import java.util.List;

public class TraceableConfigurationApplyChangesResponseDTO extends BaseDTO {

    private String success;
    private String errorMessage;
    private BigDecimal ulRev;
    private long ulConfigMtsn;
    private long ulAttachmentGrp;
    private String whoModified;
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

    public long getUlConfigMTSN() {
        return ulConfigMtsn;
    }

    public void setUlConfigMTSN(long ulConfigMtsn) {
        this.ulConfigMtsn = ulConfigMtsn;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public List<LowerConfigurationDTO> getLowerConfigurationList() {
        return lowerConfigurationList;
    }

    public void setLowerConfigurationList(List<LowerConfigurationDTO> lowerConfigurationList) {
        this.lowerConfigurationList = lowerConfigurationList;
    }

    public long getUlConfigMtsn() {
        return ulConfigMtsn;
    }

    public void setUlConfigMtsn(long ulConfigMtsn) {
        this.ulConfigMtsn = ulConfigMtsn;
    }

    public long getUlAttachmentGrp() {
        return ulAttachmentGrp;
    }

    public void setUlAttachmentGrp(long ulAttachmentGrp) {
        this.ulAttachmentGrp = ulAttachmentGrp;
    }

}
