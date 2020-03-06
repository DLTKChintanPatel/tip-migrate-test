// LINT_TAG E828DD76CFECA44302F954C1E1CFEB52AB976BDDF7B45A41A77B487AE9C3258C
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

public class StgNcDetail extends StgBase {
    private long detailId;
    private long headerId;
    private String detailType;
    private String ncLetter;
    private Long lineNumber;
    private BigDecimal lineQty;
    private String causeCode;
    private String disposition;
    private String defectCode;
    private String loginid;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ndate;
    private BigDecimal defectQty;
    private BigDecimal physicalQty;
    private Long nclineMtsn;
    private Long correctMtsn;
    private Long causeMtsn;
    private Long dispMtsn;
    private Long closeMtsn;
    private String componentPn;
    private String componentSn;
    private Long attachmentGrp;
    private String processCode; 
    private String referenceDesignator;
    private String corrCode;

    public String getCorrCode() {
        return corrCode;
    }

    public void setCorrCode(String corrCode) {
        this.corrCode = corrCode;
    }

    public long getDetailId() {
        return detailId;
    }

    public void setDetailId(long detailId) {
        this.detailId = detailId;
    }

    public long getHeaderId() {
        return headerId;
    }

    public void setHeaderId(long headerId) {
        this.headerId = headerId;
    }

    public String getDetailType() {
        return detailType;
    }

    public void setDetailType(String detailType) {
        this.detailType = detailType;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public BigDecimal getLineQty() {
        return lineQty;
    }

    public void setLineQty(BigDecimal lineQty) {
        this.lineQty = lineQty;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public Date getNdate() {
        return ndate;
    }

    public void setNdate(Date ndate) {
        this.ndate = ndate;
    }

    public BigDecimal getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(BigDecimal defectQty) {
        this.defectQty = defectQty;
    }

    public BigDecimal getPhysicalQty() {
        return physicalQty;
    }

    public void setPhysicalQty(BigDecimal physicalQty) {
        this.physicalQty = physicalQty;
    }

    public Long getNclineMtsn() {
        return nclineMtsn;
    }

    public void setNclineMtsn(Long nclineMtsn) {
        this.nclineMtsn = nclineMtsn;
    }

    public Long getCorrectMtsn() {
        return correctMtsn;
    }

    public void setCorrectMtsn(Long correctMtsn) {
        this.correctMtsn = correctMtsn;
    }

    public Long getCauseMtsn() {
        return causeMtsn;
    }

    public void setCauseMtsn(Long causeMtsn) {
        this.causeMtsn = causeMtsn;
    }

    public Long getDispMtsn() {
        return dispMtsn;
    }

    public void setDispMtsn(Long dispMtsn) {
        this.dispMtsn = dispMtsn;
    }

    public Long getCloseMtsn() {
        return closeMtsn;
    }

    public void setCloseMtsn(Long closeMtsn) {
        this.closeMtsn = closeMtsn;
    }

    public String getComponentPn() {
        return componentPn;
    }

    public void setComponentPn(String componentPn) {
        this.componentPn = componentPn;
    }

    public String getComponentSn() {
        return componentSn;
    }

    public void setComponentSn(String componentSn) {
        this.componentSn = componentSn;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getReferenceDesignator() {
        return referenceDesignator;
    }

    public void setReferenceDesignator(String referenceDesignator) {
        this.referenceDesignator = referenceDesignator;
    }
    
}
