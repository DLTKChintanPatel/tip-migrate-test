// LINT_TAG 13692B56256DAB36DAB0C7F933A2CCFB883A7B8E730FB14DDB535264303145D7
package com.tiptech.tipqadatamodel.domain;

public class SpcCriteriaExt extends DomainBase {

    private long spcCriteriaExtPk;
    private long critSn;
    private long critRev;
    private String businessUnit;
    private Long stepOrder;
    private Long stepOrderSub;

    public SpcCriteriaExt() {
    }

    public SpcCriteriaExt(long spcCriteriaExtPk, long critSn, long critRev, String businessUnit, Long stepOrder, Long stepOrderSub) {
        this.spcCriteriaExtPk = spcCriteriaExtPk;
        this.critSn = critSn;
        this.critRev = critRev;
        this.businessUnit = businessUnit;
        this.stepOrder = stepOrder;
        this.stepOrderSub = stepOrderSub;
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
}


