// LINT_TAG E119A4C142B2F1DFD82EAA0B06EBF6CF30DF6B1ECBA7F5FA9AC43CDE3AAF132B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author Paul
 */
public class QChoice extends DomainBase {

    private String opId;
    private String qValue;
    private String displayKey;
    private Short qOrder;

    public QChoice() {
    }

    public String getOpId() {
        return opId;
    }

    public void setOpId(String opId) {
        this.opId = opId;
    }

    public String getqValue() {
        return qValue;
    }

    public void setqValue(String qValue) {
        this.qValue = qValue;
    }

    public String getDisplayKey() {
        return displayKey;
    }

    public void setDisplayKey(String displayKey) {
        this.displayKey = displayKey;
    }

    public Short getqOrder() {
        return qOrder;
    }

    public void setqOrder(Short qOrder) {
        this.qOrder = qOrder;
    }

    @Override
    public String toString() {
        return "QChoice{" + "opId=" + opId + ", qValue=" + qValue + ", displayKey=" + displayKey + ", qOrder=" + qOrder + '}';
    }

    
}
