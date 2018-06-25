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
    private String qaConfirmed;
    private String whoQaConfirmed;
    private String dateQaConfirmed;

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

    public long getllOrder() {
        return llOrder;
    }
    public void setllOrder(long llOrder) {
        this.llOrder = llOrder;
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

    public String getQaConfirmed() {
        return qaConfirmed;
    }

    public void setQaConfirmed(String qaConfirmed) {
        this.qaConfirmed = qaConfirmed;
    }

    public String getWhoQaConfirmed() {
        return whoQaConfirmed;
    }

    public void setWhoQaConfirmed(String whoQaConfirmed) {
        this.whoQaConfirmed = whoQaConfirmed;
    }

    public String getDateQaConfirmed() {
        return dateQaConfirmed;
    }

    public void setDateQaConfirmed(String dateQaConfirmed) {
        this.dateQaConfirmed = dateQaConfirmed;
    }
    
    @Override
    public String toString() {
        return "LowerConfigurationDTO{" + "llSerialNumber=" + llSerialNumber +
                ", lotCode=" + lotCode +
                ", heatCode=" + heatCode +
                ", llQuantity=" + llQuantity +
                ", llPartNumber=" + llPartNumber +
                ", partDesc=" + partDesc +
                ", llRefDesignator=" + llRefDesignator +
                ", llDesignRevision=" + llDesignRevision +
                ", llCustMtsn=" + llCustMtsn +
                ", attachmentGrp=" + attachmentGrp +
                ", llOrder=" + llOrder +
                ", traceBySerialNumber=" + traceBySerialNumber +
                ", traceByLotCode=" + traceByLotCode +
                ", traceByHeatCode=" + traceByHeatCode +
                ", llUlsn=" + llUlsn +
                ", llsn=" + llsn +
                ", ulRev=" + ulRev +
                ", llcustText=" + llcustText +
                ", isTextRevised=" + isTextRevised +
                ", llComponentBomConfigId=" + llComponentBomConfigId +
                ", isDeleted=" + isDeleted +
                ", isModified=" + isModified +
                ", isInserted=" + isInserted +
                ", totalQuantity=" + totalQuantity +
                ", qaConfirmed=" + qaConfirmed +
                ", whoQaConfirmed=" + whoQaConfirmed + 
                ", dateQaConfirmed=" + dateQaConfirmed + '}';
    }

    @Override
    public int hashCode() {
        int hash = 7;
        hash = 53 * hash + Objects.hashCode(this.llSerialNumber);
        hash = 53 * hash + Objects.hashCode(this.lotCode);
        hash = 53 * hash + Objects.hashCode(this.heatCode);
        hash = 53 * hash + Objects.hashCode(this.llQuantity);
        hash = 53 * hash + Objects.hashCode(this.llPartNumber);
        hash = 53 * hash + Objects.hashCode(this.partDesc);
        hash = 53 * hash + Objects.hashCode(this.llRefDesignator);
        hash = 53 * hash + Objects.hashCode(this.llDesignRevision);
        hash = 53 * hash + Objects.hashCode(this.llCustMtsn);
        hash = 53 * hash + (int) (this.attachmentGrp ^ (this.attachmentGrp >>> 32));
        hash = 53 * hash + (int) (this.llOrder ^ (this.llOrder >>> 32));
        hash = 53 * hash + Objects.hashCode(this.traceBySerialNumber);
        hash = 53 * hash + Objects.hashCode(this.traceByLotCode);
        hash = 53 * hash + Objects.hashCode(this.traceByHeatCode);
        hash = 53 * hash + (int) (this.llUlsn ^ (this.llUlsn >>> 32));
        hash = 53 * hash + (int) (this.llsn ^ (this.llsn >>> 32));
        hash = 53 * hash + Objects.hashCode(this.ulRev);
        hash = 53 * hash + Objects.hashCode(this.llcustText);
        hash = 53 * hash + (this.isTextRevised ? 1 : 0);
        hash = 53 * hash + Objects.hashCode(this.llComponentBomConfigId);
        hash = 53 * hash + (this.isDeleted ? 1 : 0);
        hash = 53 * hash + (this.isModified ? 1 : 0);
        hash = 53 * hash + (this.isInserted ? 1 : 0);
        hash = 53 * hash + Objects.hashCode(this.totalQuantity);
        hash = 53 * hash + (this.validateLotCode ? 1 : 0);
        hash = 53 * hash + Objects.hashCode(this.qaConfirmed);
        hash = 53 * hash + Objects.hashCode(this.whoQaConfirmed);
        hash = 53 * hash + Objects.hashCode(this.dateQaConfirmed);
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
