package com.tiptech.tipqaweb.dto;

import java.math.BigDecimal;
import java.util.List;

public class TraceableConfigurationGetResponseDTO extends UserLoginResponseDTO {
      private String ulSerialNumber;
        private String ulPartNumber;
        private String ulOperation;
        private long usln;
        private BigDecimal ulRev;
        private String isConfigComplete;
        private String deviceApproved;
        private String whoModified;
        private long ulConfigMTSN;
        private long attachmentGrp;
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

    public long getUsln() {
        return usln;
    }

    public void setUsln(long usln) {
        this.usln = usln;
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

    public long getUlConfigMTSN() {
        return ulConfigMTSN;
    }

    public void setUlConfigMTSN(long ulConfigMTSN) {
        this.ulConfigMTSN = ulConfigMTSN;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public List<LowerConfigurationDTO> getLowerConfiguration() {
        return lowerConfigurationList;
    }

    public void setLowerConfiguration(List<LowerConfigurationDTO> lowerConfiguration) {
        this.lowerConfigurationList = lowerConfiguration;
    }
}
