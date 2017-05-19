package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.math.BigDecimal;
import java.util.List;

public class TraceableConfigurationApplyChangesRequestDTO extends BaseDTO {

    private String ulSerialNumber;
    private String ulPartNumber;
    private String ulOperation;
    private long ulsn;
    private BigDecimal ulRev;
    private String whoModified;
    private long ulConfigMtsn;
    private String configText;
    private boolean isTextRevised;
    private long attachmentGrp;
    private String isAttachmentRevised;
    private String businessUnit;
    private boolean completingConfig;
    private String loginId;
    private boolean isRowDeleted;
    private List<LowerConfigurationDTO> lowerConfigurationList;

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public String getUlOperation() {
        return ulOperation;
    }

    public void setUlOperation(String ulOperation) {
        this.ulOperation = ulOperation;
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

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public long getUlConfigMTSN() {
        return ulConfigMtsn;
    }

    public void setUlConfigMTSN(long ulConfigMtsn) {
        this.ulConfigMtsn = ulConfigMtsn;
    }

    public String getConfigText() {
        return configText;
    }

    public void setConfigText(String configText) {
        this.configText = configText;
    }

    public boolean getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(boolean isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getIsAttachmentRevised() {
        return isAttachmentRevised;
    }

    public void setIsAttachmentRevised(String isAttachmentRevised) {
        this.isAttachmentRevised = isAttachmentRevised;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isCompletingConfig() {
        return completingConfig;
    }

    public void setCompletingConfig(boolean completingConfig) {
        this.completingConfig = completingConfig;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public List<LowerConfigurationDTO> getLowerConfigurationList() {
        return lowerConfigurationList;
    }

    public void setLowerConfigurationList(List<LowerConfigurationDTO> lowerConfigurationDTOList) {
        this.lowerConfigurationList = lowerConfigurationDTOList;
    }

    public long getUlConfigMtsn() {
        return ulConfigMtsn;
    }
    public void setUlConfigMtsn(long ulConfigMtsn) {
        this.ulConfigMtsn = ulConfigMtsn;
    }
    public boolean isIsRowDeleted() {
        return isRowDeleted;
    }
    public void setIsRowDeleted(boolean isRowDeleted) {
        this.isRowDeleted = isRowDeleted;
    }
}
