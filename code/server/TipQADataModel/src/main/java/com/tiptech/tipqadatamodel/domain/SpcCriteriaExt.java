// LINT_TAG 1745BC240BC6A51DF7A14132A5F3BCF1F51F4AF50BB890F94E8E2D9A93B03E85
package com.tiptech.tipqadatamodel.domain;

public class SpcCriteriaExt extends DomainBase {

    private long spcCriteriaExtPk;
    private long critSn;
    private long critRev;
    private String businessUnit;
    private Long stepOrder;
    private Long subStepOrder;

    public SpcCriteriaExt() {
    }

    public SpcCriteriaExt(long spcCriteriaExtPk, long critSn, long critRev, String businessUnit, Long stepOrder, Long subStepOrder) {
        this.spcCriteriaExtPk = spcCriteriaExtPk;
        this.critSn = critSn;
        this.critRev = critRev;
        this.businessUnit = businessUnit;
        this.stepOrder = stepOrder;
        this.subStepOrder = subStepOrder;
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


