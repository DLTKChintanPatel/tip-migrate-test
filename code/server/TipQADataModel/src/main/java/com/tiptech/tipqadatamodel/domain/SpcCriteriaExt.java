// LINT_TAG 57C77398F6B857C9C14C1DC54E0576DBA33B421A06BAA04513B5605B3F757585
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "SPC_CRITERIA_EXT")
public class SpcCriteriaExt extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SPC_CRITERIA_EXT_PK")
    private long spcCriteriaExtPk;
    @Column(name = "CRIT_SN", nullable = false)
    private long critSn;
    @Column(name = "CRIT_REV", nullable = false)
    private long critRev;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "STEP_ORDER")
    private Long stepOrder;
    @Column(name = "STEP_ORDER_SUB")
    private Long stepOrderSub;
    @Column(name = "METHOD", length = 5)
    private String method;

    public SpcCriteriaExt() {
    }

    public SpcCriteriaExt(long spcCriteriaExtPk, long critSn, long critRev, String businessUnit, Long stepOrder, Long stepOrderSub, String method) {
        this.spcCriteriaExtPk = spcCriteriaExtPk;
        this.critSn = critSn;
        this.critRev = critRev;
        this.businessUnit = businessUnit;
        this.stepOrder = stepOrder;
        this.stepOrderSub = stepOrderSub;
        this.method = method;
    }

    public long getSpcCriteriaExtPk() {
        return spcCriteriaExtPk;
    }

    public void setSpcCriteriaExtPk(long spcCriteriaExtPk) {
        this.spcCriteriaExtPk = spcCriteriaExtPk;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public long getCritRev() {
        return critRev;
    }

    public void setCritRev(long critRev) {
        this.critRev = critRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getMethod() {
        return method;
    }

    public void setMethod(String method) {
        this.method = method;
    }
}
