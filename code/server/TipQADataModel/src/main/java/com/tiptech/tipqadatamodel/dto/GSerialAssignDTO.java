// LINT_TAG 414B9E57072EC64FED70F183B9866FEDA1209400CAAE3BE32DD6EC6DF52A4621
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
import java.util.Date;

/**
 *
 * @author rjw
 */
public class GSerialAssignDTO {
    private long gSerialAssignPk;
    private String serialNum;
    private String partNumber;
    private String partRevision;
    private String businessUnit;
    private String storedUid;
    private String rawUid;
    private String operator;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date opdatetime;
    private String workOrder;
    private String concatenatedUid;
    private String labelPrinted;
    private String custSerialNumber;
    private String project;
    private String contract;
    private Long contractLine;
    private String assetId;
    private String customerNumber;
    private String locateCode;
    private String configCreated;
    private String assignRevision;
    private String lastOperation;
    private String salesOrderNum;
    private Long revision;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private Long assetNumber;
    private Long custSnMtsn;
    private Long custSnAttachmentGrp;
    private String isCustSnAttachmentRevised;
    private String isCustSnTextRevised;  
    
    public GSerialAssignDTO() {}

    public long getgSerialAssignPk() {
        return gSerialAssignPk;
    }

    public void setgSerialAssignPk(long gSerialAssignPk) {
        this.gSerialAssignPk = gSerialAssignPk;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getStoredUid() {
        return storedUid;
    }

    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    public String getRawUid() {
        return rawUid;
    }

    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public Date getOpdatetime() {
        return opdatetime;
    }

    public void setOpdatetime(Date opdatetime) {
        this.opdatetime = opdatetime;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }

    public String getLabelPrinted() {
        return labelPrinted;
    }

    public void setLabelPrinted(String labelPrinted) {
        this.labelPrinted = labelPrinted;
    }

    public String getCustSerialNumber() {
        return custSerialNumber;
    }

    public void setCustSerialNumber(String custSerialNumber) {
        this.custSerialNumber = custSerialNumber;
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

    public Long getContractLine() {
        return contractLine;
    }

    public void setContractLine(Long contractLine) {
        this.contractLine = contractLine;
    }

    public String getAssetId() {
        return assetId;
    }

    public void setAssetId(String assetId) {
        this.assetId = assetId;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getConfigCreated() {
        return configCreated;
    }

    public void setConfigCreated(String configCreated) {
        this.configCreated = configCreated;
    }

    public String getAssignRevision() {
        return assignRevision;
    }

    public void setAssignRevision(String assignRevision) {
        this.assignRevision = assignRevision;
    }

    public String getLastOperation() {
        return lastOperation;
    }

    public void setLastOperation(String lastOperation) {
        this.lastOperation = lastOperation;
    }

    public String getSalesOrderNum() {
        return salesOrderNum;
    }

    public void setSalesOrderNum(String salesOrderNum) {
        this.salesOrderNum = salesOrderNum;
    }

    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
        this.revision = revision;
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

    public Long getAssetNumber() {
        return assetNumber;
    }

    public void setAssetNumber(Long assetNumber) {
        this.assetNumber = assetNumber;
    }

    public Long getCustSnMtsn() {
        return custSnMtsn;
    }

    public void setCustSnMtsn(Long custSnMtsn) {
        this.custSnMtsn = custSnMtsn;
    }

    public Long getCustSnAttachmentGrp() {
        return custSnAttachmentGrp;
    }

    public void setCustSnAttachmentGrp(Long custSnAttachmentGrp) {
        this.custSnAttachmentGrp = custSnAttachmentGrp;
    }

    public String getIsCustSnAttachmentRevised() {
        return isCustSnAttachmentRevised;
    }

    public void setIsCustSnAttachmentRevised(String isCustSnAttachmentRevised) {
        this.isCustSnAttachmentRevised = isCustSnAttachmentRevised;
    }

    public String getIsCustSnTextRevised() {
        return isCustSnTextRevised;
    }

    public void setIsCustSnTextRevised(String isCustSnTextRevised) {
        this.isCustSnTextRevised = isCustSnTextRevised;
    }

}
