package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.Objects;

public class LowerConfigurationDTO {

    private String llSerialNumber;
    private String lotCode;
    private String heatCode;
    private BigDecimal llQuantity;
    private String llPartNumber;
    private String partDesc;
    private String llRefDesignator;
    private String llDesignRevision;
    private Long llCustMtsn;
    private long attachmentGrp;
    private long llOrder;
    private String traceBySerialNumber;
    private String traceByLotCode;
    private String traceByHeatCode;
    private long llUlsn;
    private long llsn;
    private BigDecimal ulRev;
    private String llcustText;
    private boolean isTextRevised;
    private String llComponentBomConfigId;
    private boolean isDeleted;
    private boolean isModified;
    private boolean isInserted;
    private BigDecimal totalQuantity;
    private boolean validateLotCode;
    private Long stepOrder;
    private String llPartRevision;
    private String allowRevDifference;
    
    public boolean isValidateLotCode() {
        return validateLotCode;
    }

    public void setValidateLotCode(boolean validateLotCode) {
        this.validateLotCode = validateLotCode;
    }
    

    public String getLlSerialNumber() {
        return llSerialNumber;
    }

    public void setLlSerialNumber(String llSerialNumber) {
        this.llSerialNumber = llSerialNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public BigDecimal getLlQuantity() {
        return llQuantity;
    }

    public void setLlQuantity(BigDecimal llQuantity) {
        this.llQuantity = llQuantity;
    }

    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getLlRefDesignator() {
        return llRefDesignator;
    }

    public void setLlRefDesignator(String llRefDesignator) {
        this.llRefDesignator = llRefDesignator;
    }

    public String getLlDesignRevision() {
        return llDesignRevision;
    }

    public void setLlDesignRevision(String llDesignRevision) {
        this.llDesignRevision = llDesignRevision;
    }

    public Long getLlCustMtsn() {
        return llCustMtsn;
    }

    public void setLlCustMtsn(Long llCustMtsn) {
        this.llCustMtsn = llCustMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getLlOrder() {
        return llOrder;
    }
    public void setLlOrder(long llOrder) {
        this.llOrder =  llOrder;
    }
    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getTraceByLotCode() {
        return traceByLotCode;
    }

    public void setTraceByLotCode(String traceByLotCode) {
        this.traceByLotCode = traceByLotCode;
    }

    public String getTraceByHeatCode() {
        return traceByHeatCode;
    }

    public void setTraceByHeatCode(String traceByHeatCode) {
        this.traceByHeatCode = traceByHeatCode;
    }

    public long getLlUlsn() {
        return llUlsn;
    }

    public void setLlUlsn(long llUlsn) {
        this.llUlsn = llUlsn;
    }

    public long getLlsn() {
        return llsn;
    }

    public void setLlsn(long llsn) {
        this.llsn = llsn;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public String getLlcustText() {
        return llcustText;
    }

    public void setLlcustText(String llcustText) {
        this.llcustText = llcustText;
    }

    public boolean isIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(boolean isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public String getLlComponentBomConfigId() {
        return llComponentBomConfigId;
    }

    public void setLlComponentBomConfigId(String llComponentBomConfigId) {
        this.llComponentBomConfigId = llComponentBomConfigId;
    }

    public boolean isIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(boolean isDeleted) {
        this.isDeleted = isDeleted;
    }

    public boolean isIsModified() {
        return isModified;
    }

    public void setIsModified(boolean isModified) {
        this.isModified = isModified;
    }

    public boolean isIsInserted() {
        return isInserted;
    }

    public void setIsInserted(boolean isInserted) {
        this.isInserted = isInserted;
    }

    public BigDecimal getTotalQuantity() {
        return totalQuantity;
    }

    public void setTotalQuantity(BigDecimal totalQuantity) {
        this.totalQuantity = totalQuantity;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }
    
    public String getLlPartRevision() {
        return llPartRevision;
    }

    public void setLlPartRevision(String llPartRevision) {
        this.llPartRevision = llPartRevision;
    }

    public String getAllowRevDifference() {
        return allowRevDifference;
    }

    public void setAllowRevDifference(String allowRevDifference) {
        this.allowRevDifference = allowRevDifference;
    }

    @Override
    public String toString() {
        return "LowerConfigurationDTO{" + "llSerialNumber=" + getLlSerialNumber() + ", lotCode=" + getLotCode() + ", heatCode=" + getHeatCode() + ", llQuantity=" + getLlQuantity() + ", llPartNumber=" + getLlPartNumber() + ", partDesc=" + getPartDesc() + ", llRefDesignator=" + getLlRefDesignator() + ", llDesignRevision=" + getLlDesignRevision() + ", llCustMtsn=" + getLlCustMtsn() + ", attachmentGrp=" + getAttachmentGrp() + ", llOrder=" + getLlOrder() + ", traceBySerialNumber=" + getTraceBySerialNumber() + ", traceByLotCode=" + getTraceByLotCode() + ", traceByHeatCode=" + getTraceByHeatCode() + ", llUlsn=" + getLlUlsn() + ", llsn=" + getLlsn() + ", ulRev=" + getUlRev() + ", llcustText=" + getLlcustText() + ", isTextRevised=" + isIsTextRevised() + ", llComponentBomConfigId=" + getLlComponentBomConfigId() + ", isDeleted=" + isIsDeleted() + ", isModified=" + isIsModified() + ", isInserted=" + isIsInserted() + ", totalQuantity=" + getTotalQuantity() + ", stepOrder=" + getStepOrder() + ", llPartRevision=" + getLlPartRevision() + ", allowRevDifference=" + getAllowRevDifference() + '}';
    }

    @Override
    public int hashCode() {
        int hash = 7;
        hash = 53 * hash + Objects.hashCode(this.getLlSerialNumber());
        hash = 53 * hash + Objects.hashCode(this.getLotCode());
        hash = 53 * hash + Objects.hashCode(this.getHeatCode());
        hash = 53 * hash + Objects.hashCode(this.getLlQuantity());
        hash = 53 * hash + Objects.hashCode(this.getLlPartNumber());
        hash = 53 * hash + Objects.hashCode(this.getPartDesc());
        hash = 53 * hash + Objects.hashCode(this.getLlRefDesignator());
        hash = 53 * hash + Objects.hashCode(this.getLlDesignRevision());
        hash = 53 * hash + Objects.hashCode(this.getLlCustMtsn());
        hash = 53 * hash + (int) (this.getAttachmentGrp() ^ (this.getAttachmentGrp() >>> 32));
        hash = 53 * hash + (int) (this.getLlOrder() ^ (this.getLlOrder() >>> 32));
        hash = 53 * hash + Objects.hashCode(this.getTraceBySerialNumber());
        hash = 53 * hash + Objects.hashCode(this.getTraceByLotCode());
        hash = 53 * hash + Objects.hashCode(this.getTraceByHeatCode());
        hash = 53 * hash + (int) (this.getLlUlsn() ^ (this.getLlUlsn() >>> 32));
        hash = 53 * hash + (int) (this.getLlsn() ^ (this.getLlsn() >>> 32));
        hash = 53 * hash + Objects.hashCode(this.getUlRev());
        hash = 53 * hash + Objects.hashCode(this.getLlcustText());
        hash = 53 * hash + (this.isIsTextRevised() ? 1 : 0);
        hash = 53 * hash + Objects.hashCode(this.getLlComponentBomConfigId());
        hash = 53 * hash + (this.isIsDeleted() ? 1 : 0);
        hash = 53 * hash + (this.isIsModified() ? 1 : 0);
        hash = 53 * hash + (this.isIsInserted() ? 1 : 0);
        hash = 53 * hash + Objects.hashCode(this.getTotalQuantity());
        hash = 53 * hash + (this.isValidateLotCode() ? 1 : 0);
        hash = 53 * hash + Objects.hashCode(this.getLlPartRevision());
        hash = 53 * hash + Objects.hashCode(this.getAllowRevDifference());
        return hash;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }
        if (obj == null) {
            return false;
        }
        if (getClass() != obj.getClass()) {
            return false;
        }
        final LowerConfigurationDTO other = (LowerConfigurationDTO) obj;
        if (!Objects.equals(this.llSerialNumber, other.llSerialNumber)) {
            return false;
        }
        if (!Objects.equals(this.llPartNumber, other.llPartNumber)) {
            return false;
        }
        return true;
    }

    
      

}
