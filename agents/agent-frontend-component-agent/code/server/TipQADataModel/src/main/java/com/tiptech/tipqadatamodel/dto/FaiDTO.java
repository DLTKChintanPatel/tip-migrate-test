// LINT_TAG A6146E4A8CF1E0B3EA49A34E05122CA126285113151D3331D02AA884060F584B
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

import java.util.Date;

/**
 *
 * @author Paul
 */
public class FaiDTO extends BaseDTO {

    private Long ipFirstReceiptPk;
    private String partNumber;
    private String partRevision;
    private String operationCode;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date firstDate;
    private String forceFiOnNextR;
    private Long ipFirstRecptId;
    private String businessUnit;
    private Long revision;
    private String whoModified;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateModified;
    private String partType;
    private String faiType;
    private String reason;
    private Long ipsn;
    private String serialNum;
    private String reviewedBy;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date reviewDate;
    private String faiOrgCode;
    private String poNumber;
    private String faiComplete;
    private String completedBy;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateCompleted;
    private String hardCopy;
    private String reasonForReactivation;
    private String originatingBusinessUnit;
    private String supersededPartNumber;
    private String supersededPartRevision;
    private Long faiScopeMtsn;
    private Long faiScopeAttachGrp;
    private String isFaiScopeTextRevised;
    private String isFaiAttachmentRevised;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date configEffectiveDate;
    private String designChange;
    private String mfgSources;
    private String mfgProcesses;
    private String mfgInspMethods;
    private String mfgLocation;
    private String toolingMaterials;
    private String naturalManMadeEvent;
    private String productionLapse;
    private String faiOther;
    private String customerApprovalReq;
    private String customerEngEval;
    private String customerOversightReq;
    private String workOrder;
    private String factoryCode;
    private String rStatus;
    private String faiScope; // for sending memo text when changed

    // For Creating FAI related to Ip record
    private String typeCode;
    private Long typeRev;


    public FaiDTO () {
    }

    public Long getIpFirstReceiptPk () {
        return ipFirstReceiptPk;
    }

    public void setIpFirstReceiptPk ( Long ipFirstReceiptPk ) {
        this.ipFirstReceiptPk = ipFirstReceiptPk;
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public String getPartRevision () {
        return partRevision;
    }

    public void setPartRevision ( String partRevision ) {
        this.partRevision = partRevision;
    }

    public String getOperationCode () {
        return operationCode;
    }

    public void setOperationCode ( String operationCode ) {
        this.operationCode = operationCode;
    }

    public Date getFirstDate () {
        return firstDate;
    }

    public void setFirstDate ( Date firstDate ) {
        this.firstDate = firstDate;
    }

    public String getForceFiOnNextR () {
        return forceFiOnNextR;
    }

    public void setForceFiOnNextR ( String forceFiOnNextR ) {
        this.forceFiOnNextR = forceFiOnNextR;
    }

    public Long getIpFirstRecptId () {
        return ipFirstRecptId;
    }

    public void setIpFirstRecptId ( Long ipFirstRecptId ) {
        this.ipFirstRecptId = ipFirstRecptId;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public Long getRevision () {
        return revision;
    }

    public void setRevision ( Long revision ) {
        this.revision = revision;
    }

    public String getWhoModified () {
        return whoModified;
    }

    public void setWhoModified ( String whoModified ) {
        this.whoModified = whoModified;
    }

    public Date getDateModified () {
        return dateModified;
    }

    public void setDateModified ( Date dateModified ) {
        this.dateModified = dateModified;
    }

    public String getPartType () {
        return partType;
    }

    public void setPartType ( String partType ) {
        this.partType = partType;
    }

    public String getFaiType () {
        return faiType;
    }

    public void setFaiType ( String faiType ) {
        this.faiType = faiType;
    }

    public String getReason () {
        return reason;
    }

    public void setReason ( String reason ) {
        this.reason = reason;
    }

    public Long getIpsn () {
        return ipsn;
    }

    public void setIpsn ( Long ipsn ) {
        this.ipsn = ipsn;
    }

    public String getSerialNum () {
        return serialNum;
    }

    public void setSerialNum ( String serialNum ) {
        this.serialNum = serialNum;
    }

    public String getReviewedBy () {
        return reviewedBy;
    }

    public void setReviewedBy ( String reviewedBy ) {
        this.reviewedBy = reviewedBy;
    }

    public Date getReviewDate () {
        return reviewDate;
    }

    public void setReviewDate ( Date reviewDate ) {
        this.reviewDate = reviewDate;
    }

    public String getFaiOrgCode () {
        return faiOrgCode;
    }

    public void setFaiOrgCode ( String faiOrgCode ) {
        this.faiOrgCode = faiOrgCode;
    }

    public String getPoNumber () {
        return poNumber;
    }

    public void setPoNumber ( String poNumber ) {
        this.poNumber = poNumber;
    }

    public String getFaiComplete () {
        return faiComplete;
    }

    public void setFaiComplete ( String faiComplete ) {
        this.faiComplete = faiComplete;
    }

    public String getCompletedBy () {
        return completedBy;
    }

    public void setCompletedBy ( String completedBy ) {
        this.completedBy = completedBy;
    }

    public Date getDateCompleted () {
        return dateCompleted;
    }

    public void setDateCompleted ( Date dateCompleted ) {
        this.dateCompleted = dateCompleted;
    }

    public String getHardCopy () {
        return hardCopy;
    }

    public void setHardCopy ( String hardCopy ) {
        this.hardCopy = hardCopy;
    }

    public String getReasonForReactivation () {
        return reasonForReactivation;
    }

    public void setReasonForReactivation ( String reasonForReactivation ) {
        this.reasonForReactivation = reasonForReactivation;
    }

    public String getOriginatingBusinessUnit () {
        return originatingBusinessUnit;
    }

    public void setOriginatingBusinessUnit ( String originatingBusinessUnit ) {
        this.originatingBusinessUnit = originatingBusinessUnit;
    }

    public String getSupersededPartNumber () {
        return supersededPartNumber;
    }

    public void setSupersededPartNumber ( String supersededPartNumber ) {
        this.supersededPartNumber = supersededPartNumber;
    }

    public String getSupersededPartRevision () {
        return supersededPartRevision;
    }

    public void setSupersededPartRevision ( String supersededPartRevision ) {
        this.supersededPartRevision = supersededPartRevision;
    }

    public Long getFaiScopeMtsn () {
        return faiScopeMtsn;
    }

    public void setFaiScopeMtsn ( Long faiScopeMtsn ) {
        this.faiScopeMtsn = faiScopeMtsn;
    }

    public Long getFaiScopeAttachGrp () {
        return faiScopeAttachGrp;
    }

    public void setFaiScopeAttachGrp ( Long faiScopeAttachGrp ) {
        this.faiScopeAttachGrp = faiScopeAttachGrp;
    }

    public String getIsFaiScopeTextRevised () {
        return isFaiScopeTextRevised;
    }

    public void setIsFaiScopeTextRevised ( String isFaiScopeTextRevised ) {
        this.isFaiScopeTextRevised = isFaiScopeTextRevised;
    }

    public String getIsFaiAttachmentRevised () {
        return isFaiAttachmentRevised;
    }

    public void setIsFaiAttachmentRevised ( String isFaiAttachmentRevised ) {
        this.isFaiAttachmentRevised = isFaiAttachmentRevised;
    }

    public Date getConfigEffectiveDate () {
        return configEffectiveDate;
    }

    public void setConfigEffectiveDate ( Date configEffectiveDate ) {
        this.configEffectiveDate = configEffectiveDate;
    }

    public String getDesignChange () {
        return designChange;
    }

    public void setDesignChange ( String designChange ) {
        this.designChange = designChange;
    }

    public String getMfgSources () {
        return mfgSources;
    }

    public void setMfgSources ( String mfgSources ) {
        this.mfgSources = mfgSources;
    }

    public String getMfgProcesses () {
        return mfgProcesses;
    }

    public void setMfgProcesses ( String mfgProcesses ) {
        this.mfgProcesses = mfgProcesses;
    }

    public String getMfgInspMethods () {
        return mfgInspMethods;
    }

    public void setMfgInspMethods ( String mfgInspMethods ) {
        this.mfgInspMethods = mfgInspMethods;
    }

    public String getMfgLocation () {
        return mfgLocation;
    }

    public void setMfgLocation ( String mfgLocation ) {
        this.mfgLocation = mfgLocation;
    }

    public String getToolingMaterials () {
        return toolingMaterials;
    }

    public void setToolingMaterials ( String toolingMaterials ) {
        this.toolingMaterials = toolingMaterials;
    }

    public String getNaturalManMadeEvent () {
        return naturalManMadeEvent;
    }

    public void setNaturalManMadeEvent ( String naturalManMadeEvent ) {
        this.naturalManMadeEvent = naturalManMadeEvent;
    }

    public String getProductionLapse () {
        return productionLapse;
    }

    public void setProductionLapse ( String productionLapse ) {
        this.productionLapse = productionLapse;
    }

    public String getFaiOther () {
        return faiOther;
    }

    public void setFaiOther ( String faiOther ) {
        this.faiOther = faiOther;
    }

    public String getCustomerApprovalReq () {
        return customerApprovalReq;
    }

    public void setCustomerApprovalReq ( String customerApprovalReq ) {
        this.customerApprovalReq = customerApprovalReq;
    }

    public String getCustomerEngEval () {
        return customerEngEval;
    }

    public void setCustomerEngEval ( String customerEngEval ) {
        this.customerEngEval = customerEngEval;
    }

    public String getCustomerOversightReq () {
        return customerOversightReq;
    }

    public void setCustomerOversightReq ( String customerOversightReq ) {
        this.customerOversightReq = customerOversightReq;
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public String getFactoryCode () {
        return factoryCode;
    }

    public void setFactoryCode ( String factoryCode ) {
        this.factoryCode = factoryCode;
    }

    public String getrStatus () {
        return rStatus;
    }

    public void setrStatus ( String rStatus ) {
        this.rStatus = rStatus;
    }

    public String getFaiScope () {
        return faiScope;
    }

    public void setFaiScope ( String faiScope ) {
        this.faiScope = faiScope;
    }

    public boolean validate () {
        return true;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public Long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(Long typeRev) {
        this.typeRev = typeRev;
    }
}
