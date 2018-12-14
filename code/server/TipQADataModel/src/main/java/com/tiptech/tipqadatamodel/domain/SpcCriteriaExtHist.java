// LINT_TAG CE07D830F7D6723DCD9E95FB2EB9802322DF3CEF6B4F640146E4DE377221BB30
package com.tiptech.tipqadatamodel.domain;

public class SpcCriteriaExtHist extends DomainBase {

    private long spcCriteriaExtHistPk;
    private long spcCriteriaExtPk;
    private long critSn;
    private long critRev;
    private String businessUnit;
    private Long stepOrder;
    private Long subStepOrder;

    public SpcCriteriaExtHist() {
    }

    public SpcCriteriaExtHist(long spcCriteriaExtHistPk, long spcCriteriaExtPk, long critSn, long critRev, String businessUnit, Long stepOrder, Long subStepOrder) {
        this.spcCriteriaExtHistPk = spcCriteriaExtHistPk;
        this.spcCriteriaExtPk = spcCriteriaExtPk;
        this.critSn = critSn;
        this.critRev = critRev;
        this.businessUnit = businessUnit;
        this.stepOrder = stepOrder;
        this.subStepOrder = subStepOrder;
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

    public Long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }
}


