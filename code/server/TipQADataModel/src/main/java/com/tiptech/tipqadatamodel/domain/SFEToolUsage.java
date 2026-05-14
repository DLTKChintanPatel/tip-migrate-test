package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "SFE_TOOL_USAGE")
public class SFEToolUsage extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SFE_TOOL_USAGE_PK")
    private long sfeToolUsagePk;
    @Column(name = "GT_USAGE_SN", nullable = false)
    private Long gtUsageSn;
    @Column(name = "MODULE_SN", nullable = false)
    private Long moduleSn;
    @Column(name = "MODULE", nullable = false, length = 3)
    private String module;
    @Column(name = "TOOL_NUM", nullable = false, length = 32)
    private String toolNum;
    @Column(name = "PART_NUMBER", length = 50)
    private String partNumber;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "WORK_ORDER", length = 50)
    private String workOrder;
    @Column(name = "OPERATION_CODE", length = 15)
    private String operationCode;
    @Column(name = "STEP_ORDER")
    private Long stepOrder;
    @Column(name = "STEP_ORDER_SUB")
    private Long stepOrderSub;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;

    public long getSfeToolUsagePk() {
        return sfeToolUsagePk;
    }

    public void setSfeToolUsagePk(long sfeToolUsagePk) {
        this.sfeToolUsagePk = sfeToolUsagePk;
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