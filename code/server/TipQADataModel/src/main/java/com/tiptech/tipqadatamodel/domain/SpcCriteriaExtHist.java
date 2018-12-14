// LINT_TAG 2A4352417952019A956AB42B16EEF823862E4E7116E6643D8D18B161520748E1
package com.tiptech.tipqadatamodel.domain;

public class SpcCriteriaExtHist extends DomainBase {

    private long spcCriteriaExtHistPk;
    private long spcCriteriaExtPk;
    private long critSn;
    private long critRev;
    private String businessUnit;
    private Long stepOrder;
    private Long stepOrderSub;

    public SpcCriteriaExtHist() {
    }

    public SpcCriteriaExtHist(long spcCriteriaExtHistPk, long spcCriteriaExtPk, long critSn, long critRev, String businessUnit, Long stepOrder, Long stepOrderSub) {
        this.spcCriteriaExtHistPk = spcCriteriaExtHistPk;
        this.spcCriteriaExtPk = spcCriteriaExtPk;
        this.critSn = critSn;
        this.critRev = critRev;
        this.businessUnit = businessUnit;
        this.stepOrder = stepOrder;
        this.stepOrderSub = stepOrderSub;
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
}


