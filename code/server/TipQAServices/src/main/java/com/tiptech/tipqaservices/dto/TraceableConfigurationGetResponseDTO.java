package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.List;

public class TraceableConfigurationGetResponseDTO extends UserLoginResponseDTO {
    
    private String ulLotCode;
    private String ulSerialNumber;
    private String ulPartNumber;
    private String ulOperation;
    private long ulsn;
    private BigDecimal ulRev;
    private String isConfigComplete;
    private String deviceApproved;
    private String whoModified;
    private long ulConfigMtsn;
    private long attachmentGrp;
    private BigDecimal ulQuantity;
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

    public String getIsConfigComplete() {
        return isConfigComplete;
    }

    public void setIsConfigComplete(String isConfigComplete) {
        this.isConfigComplete = isConfigComplete;
    }

    public String getDeviceApproved() {
        return deviceApproved;
    }

    public void setDeviceApproved(String deviceApproved) {
        this.deviceApproved = deviceApproved;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public long getUlConfigMtsn() {
        return ulConfigMtsn;
    }

    public void setUlConfigMtsn(long ulConfigMtsn) {
        this.ulConfigMtsn = ulConfigMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public List<LowerConfigurationDTO> getLowerConfigurationList() {
        return lowerConfigurationList;
    }

    public void setLowerConfigurationList(List<LowerConfigurationDTO> lowerConfigurationList) {
        this.lowerConfigurationList = lowerConfigurationList;
    }

    public String getUlLotCode() {
        return ulLotCode;
    }

    public void setUlLotCode(String ulLotCode) {
        this.ulLotCode = ulLotCode;
    }

    public BigDecimal getUlQuantity() {
        return ulQuantity;
    }

    public void setUlQuantity(BigDecimal ulQuantity) {
        this.ulQuantity = ulQuantity;
    }

    
}
