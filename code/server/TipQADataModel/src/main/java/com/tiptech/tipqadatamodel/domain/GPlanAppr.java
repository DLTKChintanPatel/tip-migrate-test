// LINT_TAG 4A5652C6521F7CDFE1A659A6A17368EEEA2F269EBA730A5CA21A1743D2695C90

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;


public class GPlanAppr extends DomainBase{
    private long gPlanApprPk;
    private String revision; 
    private String approvedBy;
    private Long asmntOrder;
    private String planApprovalStatus;
    private String businessUnit;
    private String transactedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date transactionCompleted;
    private String planItem;
    private String itemValue;
    private long planNumber;
    private long planRevision;
    private Long specInstSn;

    //non DB fields
    private Long stepOrder;
    private Long stepOrderSub;

    public long getgPlanApprPk() {
        return gPlanApprPk;
    }

    public void setgPlanApprPk(long gPlanApprPk) {
        this.gPlanApprPk = gPlanApprPk;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public String getApprovedBy() {
        return approvedBy;
    }

    public void setApprovedBy(String approvedBy) {
        this.approvedBy = approvedBy;
    }

    public Long getAsmntOrder() {
        return asmntOrder;
    }

    public void setAsmntOrder(Long asmntOrder) {
        this.asmntOrder = asmntOrder;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTransactedBy() {
        return transactedBy;
    }

    public void setTransactedBy(String transactedBy) {
        this.transactedBy = transactedBy;
    }

    public Date getTransactionCompleted() {
        return transactionCompleted;
    }

    public void setTransactionCompleted(Date transactionCompleted) {
        this.transactionCompleted = transactionCompleted;
    }

    public String getPlanItem() {
        return planItem;
    }

    public void setPlanItem(String planItem) {
        this.planItem = planItem;
    }

    public String getItemValue() {
        return itemValue;
    }

    public void setItemValue(String itemValue) {
        this.itemValue = itemValue;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public Long getSpecInstSn() {
        return specInstSn;
    }

    public void setSpecInstSn(Long specInstSn) {
        this.specInstSn = specInstSn;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }
}
