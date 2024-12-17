package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class SFEToolUsageHist extends DomainBase {
    private long sfeToolUsageHistPk;
    private Long gtUsageSn;
    private Long moduleSn;
    private String module;
    private String toolNum;
    private String partNumber;
    private String businessUnit;
    private String workOrder;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private String whoModified;
    private Date dateModified;

    public long getSfeToolUsageHistPk() {
        return sfeToolUsageHistPk;
    }

    public void setSfeToolUsageHistPk(long sfeToolUsageHistPk) {
        this.sfeToolUsageHistPk = sfeToolUsageHistPk;
    }

    public Long getGtUsageSn() {
        return gtUsageSn;
    }

    public void setGtUsageSn(Long gtUsageSn) {
        this.gtUsageSn = gtUsageSn;
    }

    public Long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(Long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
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

}
