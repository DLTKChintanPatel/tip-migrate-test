// LINT_TAG 7716F4A620EC85849C012A3B757816C41BB918E0471846DB32E7DA8AB48533A4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


import javax.persistence.Entity;

/**
 *
 * @author Paul
 */
@Entity
public class QChoice extends DomainBase {
    private String opId;
    private Short qOrder;
    private String qValue;
    private String displayKey;
    
    public QChoice() {}

    public String getOpId() {
        return opId;
    }

    public void setOpId(String opId) {
        this.opId = opId;
    }

    public Short getqOrder() {
        return qOrder;
    }

    public void setqOrder(Short qOrder) {
        this.qOrder = qOrder;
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
    
}
