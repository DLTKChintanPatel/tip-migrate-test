// LINT_TAG DC4441EB3BD3055AC210A55CDE60F7DF548CAD2864DDCFFDD17538DDCB71FC0D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author sazzad
 */
public class NcLineDDTO{
    // NCLINE
    private String ncLetter;
    private BigDecimal discLineQty;
    private String discCauseCode;
    private String discDisposition;
    private String defectCode;
    private BigDecimal defectQty;
    private String defectLocation;
    private String complaintCode;
    private String processCode;
    private Long nclineMtsn;
    private long discAttachmentGrp;
    // NCLINE_C
    private String corrCode;
    private String caCode;
    // NCLINE_D
    private Long lineNumber;
    private String dispCauseCode;
    private String dispDisposition;
    private BigDecimal dispLineQty;
    private BigDecimal costOfQuality;
    private Long dispMtsn;
    private long dispAttachmentGrp;
    // NCLINE_CLS
    private BigDecimal physicalQty;

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public BigDecimal getDiscLineQty() {
        return discLineQty;
    }

    public void setDiscLineQty(BigDecimal discLineQty) {
        this.discLineQty = discLineQty;
    }

    public String getDiscCauseCode() {
        return discCauseCode;
    }

    public void setDiscCauseCode(String discCauseCode) {
        this.discCauseCode = discCauseCode;
    }

    public String getDiscDisposition() {
        return discDisposition;
    }

    public void setDiscDisposition(String discDisposition) {
        this.discDisposition = discDisposition;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public BigDecimal getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(BigDecimal defectQty) {
        this.defectQty = defectQty;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getComplaintCode() {
        return complaintCode;
    }

    public void setComplaintCode(String complaintCode) {
        this.complaintCode = complaintCode;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public Long getNclineMtsn() {
        return nclineMtsn;
    }

    public void setNclineMtsn(Long nclineMtsn) {
        this.nclineMtsn = nclineMtsn;
    }

    public long getDiscAttachmentGrp() {
        return discAttachmentGrp;
    }

    public void setDiscAttachmentGrp(long discAttachmentGrp) {
        this.discAttachmentGrp = discAttachmentGrp;
    }

    public String getCorrCode() {
        return corrCode;
    }

    public void setCorrCode(String corrCode) {
        this.corrCode = corrCode;
    }

    public String getCaCode() {
        return caCode;
    }

    public void setCaCode(String caCode) {
        this.caCode = caCode;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getDispCauseCode() {
        return dispCauseCode;
    }

    public void setDispCauseCode(String dispCauseCode) {
        this.dispCauseCode = dispCauseCode;
    }

    public String getDispDisposition() {
        return dispDisposition;
    }

    public void setDispDisposition(String dispDisposition) {
        this.dispDisposition = dispDisposition;
    }

    public BigDecimal getDispLineQty() {
        return dispLineQty;
    }

    public void setDispLineQty(BigDecimal dispLineQty) {
        this.dispLineQty = dispLineQty;
    }

    public BigDecimal getCostOfQuality() {
        return costOfQuality;
    }

    public void setCostOfQuality(BigDecimal costOfQuality) {
        this.costOfQuality = costOfQuality;
    }

    public Long getDispMtsn() {
        return dispMtsn;
    }

    public void setDispMtsn(Long dispMtsn) {
        this.dispMtsn = dispMtsn;
    }

    public long getDispAttachmentGrp() {
        return dispAttachmentGrp;
    }

    public void setDispAttachmentGrp(long dispAttachmentGrp) {
        this.dispAttachmentGrp = dispAttachmentGrp;
    }

    public BigDecimal getPhysicalQty() {
        return physicalQty;
    }

    public void setPhysicalQty(BigDecimal physicalQty) {
        this.physicalQty = physicalQty;
    }
}
