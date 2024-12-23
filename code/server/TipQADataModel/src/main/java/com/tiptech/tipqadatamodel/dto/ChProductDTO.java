// LINT_TAG BD75513CBC33B4F3D7BC4EC4D316F110C1BE2DB5571FA18FF02C1EFAFC293BFD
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
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;


public class ChProductDTO {
    
    //Common
    private long chsn;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private long revision;
    private String chLetter;
    
    //ChProduct
    private long chProductPk;
    private String partNumber;
    private String deviceType;
    private String productModelNum;
    private String lotNumber;
    private String serialNum;
    private String other;
    private String manufactureSite;
    private String toBeReturned;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateExpectReturn;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateActualReturn;
    private Long productMtsn;
    private long attachmentGrp;
    private Long casn;
    private String isTextRevised;
    private String isAttachmentRevised;
    private BigDecimal lineQty;
    private Long chLetterOrd;
    private String isLetterDeleted;
    private String supplierPartNumber;
    private String mfgPartNumber;
    private String workSupervisor;
    private String workOrder;
    private String locateCode;
    private String commentsText;
    private String projectDesc;

    //ChProductStd
    private long chProductStdPk;
    private String project;
    private String contract;
    private String returnAuthNumber;
    private String orgSalesOrderNumber;
    private String orgSalesLineItemNumber;
    private BigDecimal value;
    private Long quantityShipped;
    private String invoiceDocNumber;
    private String customerQarNumber;

    //Other
    private String canumber;
    private String caStatus;
    private String partDescription;


    public long getChProductPk() {
        return chProductPk;
    }

    public void setChProductPk(long chProductPk) {
        this.chProductPk = chProductPk;
    }

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getDeviceType() {
        return deviceType;
    }

    public void setDeviceType(String deviceType) {
        this.deviceType = deviceType;
    }

    public String getProductModelNum() {
        return productModelNum;
    }

    public void setProductModelNum(String productModelNum) {
        this.productModelNum = productModelNum;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getOther() {
        return other;
    }

    public void setOther(String other) {
        this.other = other;
    }

    public String getManufactureSite() {
        return manufactureSite;
    }

    public void setManufactureSite(String manufactureSite) {
        this.manufactureSite = manufactureSite;
    }

    public String getToBeReturned() {
        return toBeReturned;
    }

    public void setToBeReturned(String toBeReturned) {
        this.toBeReturned = toBeReturned;
    }

    public Date getDateExpectReturn() {
        return dateExpectReturn;
    }

    public void setDateExpectReturn(Date dateExpectReturn) {
        this.dateExpectReturn = dateExpectReturn;
    }

    public Date getDateActualReturn() {
        return dateActualReturn;
    }

    public void setDateActualReturn(Date dateActualReturn) {
        this.dateActualReturn = dateActualReturn;
    }

    public Long getProductMtsn() {
        return productMtsn;
    }

    public void setProductMtsn(Long productMtsn) {
        this.productMtsn = productMtsn;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public Long getCasn() {
        return casn;
    }

    public void setCasn(Long casn) {
        this.casn = casn;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public String getIsAttachmentRevised() {
        return isAttachmentRevised;
    }

    public void setIsAttachmentRevised(String isAttachmentRevised) {
        this.isAttachmentRevised = isAttachmentRevised;
    }

    public String getChLetter() {
        return chLetter;
    }

    public void setChLetter(String chLetter) {
        this.chLetter = chLetter;
    }

    public BigDecimal getLineQty() {
        return lineQty;
    }

    public void setLineQty(BigDecimal lineQty) {
        this.lineQty = lineQty;
    }

    public Long getChLetterOrd() {
        return chLetterOrd;
    }

    public void setChLetterOrd(Long chLetterOrd) {
        this.chLetterOrd = chLetterOrd;
    }

    public String getIsLetterDeleted() {
        return isLetterDeleted;
    }

    public void setIsLetterDeleted(String isLetterDeleted) {
        this.isLetterDeleted = isLetterDeleted;
    }

    public String getSupplierPartNumber() {
        return supplierPartNumber;
    }

    public void setSupplierPartNumber(String supplierPartNumber) {
        this.supplierPartNumber = supplierPartNumber;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getWorkSupervisor() {
        return workSupervisor;
    }

    public void setWorkSupervisor(String workSupervisor) {
        this.workSupervisor = workSupervisor;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public long getChProductStdPk() {
        return chProductStdPk;
    }

    public void setChProductStdPk(long chProductStdPk) {
        this.chProductStdPk = chProductStdPk;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getReturnAuthNumber() {
        return returnAuthNumber;
    }

    public void setReturnAuthNumber(String returnAuthNumber) {
        this.returnAuthNumber = returnAuthNumber;
    }

    public String getOrgSalesOrderNumber() {
        return orgSalesOrderNumber;
    }

    public void setOrgSalesOrderNumber(String orgSalesOrderNumber) {
        this.orgSalesOrderNumber = orgSalesOrderNumber;
    }

    public String getOrgSalesLineItemNumber() {
        return orgSalesLineItemNumber;
    }

    public void setOrgSalesLineItemNumber(String orgSalesLineItemNumber) {
        this.orgSalesLineItemNumber = orgSalesLineItemNumber;
    }

    public BigDecimal getValue() {
        return this.value;
    }

    public void setValue(BigDecimal value) {
        this.value = value;
    }

    public Long getQuantityShipped() {
        return quantityShipped;
    }

    public void setQuantityShipped(Long quantityShipped) {
        this.quantityShipped = quantityShipped;
    }

    public String getInvoiceDocNumber() {
        return invoiceDocNumber;
    }

    public void setInvoiceDocNumber(String invoiceDocNumber) {
        this.invoiceDocNumber = invoiceDocNumber;
    }

    public String getCustomerQarNumber() {
        return customerQarNumber;
    }

    public void setCustomerQarNumber(String customerQarNumber) {
        this.customerQarNumber = customerQarNumber;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
    }
}
