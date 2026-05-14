// LINT_TAG 31EC0D4AF0D8F815147FF87AD4B580B6B1EEFCC3B6CA7FF34F8903727DF84BE0
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "SPC_CRITERIA_EXT_HIST")
public class SpcCriteriaExtHist extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SPC_CRITERIA_EXT_HIST_PK")
    private long spcCriteriaExtHistPk;
    @Column(name = "SPC_CRITERIA_EXT_PK", nullable = false)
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

    public SpcCriteriaExtHist() {
    }

    public SpcCriteriaExtHist(long spcCriteriaExtHistPk, long spcCriteriaExtPk, long critSn, long critRev, String businessUnit, Long stepOrder, Long stepOrderSub, String method) {
        this.spcCriteriaExtHistPk = spcCriteriaExtHistPk;
        this.spcCriteriaExtPk = spcCriteriaExtPk;
        this.critSn = critSn;
        this.critRev = critRev;
        this.businessUnit = businessUnit;
        this.stepOrder = stepOrder;
        this.stepOrderSub = stepOrderSub;
        this.method = method;
    }

    public long getSpcCriteriaExtHistPk() {
        return spcCriteriaExtHistPk;
    }

    public void setSpcCriteriaExtHistPk(long spcCriteriaExtHistPk) {
        this.spcCriteriaExtHistPk = spcCriteriaExtHistPk;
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
