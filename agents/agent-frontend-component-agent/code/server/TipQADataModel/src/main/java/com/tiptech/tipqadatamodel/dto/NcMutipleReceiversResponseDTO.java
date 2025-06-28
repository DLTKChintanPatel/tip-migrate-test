// LINT_TAG CD09B1678AC1CFFEC5A5FB3AD10FC5EA948110A209F6F639A6145DE8AB150C92
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class NcMutipleReceiversResponseDTO {
    private long ncsn;
    private String receiverNum;
    private String poNumber;
    private Long lineNumber;
    private String businessUnit;
    private long ncMultipleReceiversPk;
    private BigDecimal addedReceiverQty;
    private Long releaseNum;
    private String partNumber;
    private String supplier;

    private String siteCode;

    private String inspBy;
    private String wdsProject;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRec;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateInsp;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dueDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompleted;
    private BigDecimal lotQty;

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public NcMutipleReceiversResponseDTO() {
    }
    
    

    public NcMutipleReceiversResponseDTO(Object[] element) {
        this.ncsn =  element[0] != null? ((Number)element[0]).longValue() : 0;
        this.receiverNum =  (String)element[1];
        this.poNumber = (String)element[2];
        this.lineNumber =  (element[3] != null)?((BigDecimal)element[3]).longValueExact() : 0;
        this.businessUnit = (String)element[4];
        this.ncMultipleReceiversPk =  element[5] != null? ((Number)element[5]).longValue() : 0;
        this.addedReceiverQty = (element[6] != null)?  new BigDecimal(((Number)element[6]).toString()) : BigDecimal.ZERO;
        this.releaseNum =  (element[7] != null)?((BigDecimal)element[7]).longValueExact() : 0;
        this.partNumber = (String)element[8];
        this.supplier = (String)element[9];
        this.inspBy = (String)element[10];
        this.wdsProject = (String)element[11];
        this.dateRec = (Date)element[12];
        this.dateInsp = (Date)element[13];
        this.dueDate = (Date)element[14];
        this.dateCompleted = (Date)element[15];
        this.lotQty = (element[16] != null)?  new BigDecimal(((Number)element[16]).toString()) : BigDecimal.ZERO;
        this.siteCode = (String)element[17];
    }
    
    
    
    

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getNcMultipleReceiversPk() {
        return ncMultipleReceiversPk;
    }

    public void setNcMultipleReceiversPk(long ncMultipleReceiversPk) {
        this.ncMultipleReceiversPk = ncMultipleReceiversPk;
    }

    public BigDecimal getAddedReceiverQty() {
        return addedReceiverQty;
    }

    public void setAddedReceiverQty(BigDecimal addedReceiverQty) {
        this.addedReceiverQty = addedReceiverQty;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public String getWdsProject() {
        return wdsProject;
    }

    public void setWdsProject(String wdsProject) {
        this.wdsProject = wdsProject;
    }

    public Date getDateRec() {
        return dateRec;
    }

    public void setDateRec(Date dateRec) {
        this.dateRec = dateRec;
    }

    public Date getDateInsp() {
        return dateInsp;
    }

    public void setDateInsp(Date dateInsp) {
        this.dateInsp = dateInsp;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    @Override
    public String toString() {
        return "NcMutipleReceiversResponseDTO{" + "ncsn=" + ncsn + ", receiverNum=" + receiverNum + ", poNumber=" + poNumber + ", lineNumber=" + lineNumber + ", businessUnit=" + businessUnit + ", ncMultipleReceiversPk=" + ncMultipleReceiversPk + ", addedReceiverQty=" + addedReceiverQty + ", releaseNum=" + releaseNum + ", partNumber=" + partNumber + ", supplier=" + supplier + ", inspBy=" + inspBy + ", wdsProject=" + wdsProject + ", dateRec=" + dateRec + ", dateInsp=" + dateInsp + ", dueDate=" + dueDate + ", dateCompleted=" + dateCompleted + ", lotQty=" + lotQty + '}';
    }
   
    
    
    
    
    
}
