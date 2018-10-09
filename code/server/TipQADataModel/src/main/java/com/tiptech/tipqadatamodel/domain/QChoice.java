// LINT_TAG 1601883C786B109EFAEA1AE999DCDF018B21AF9B4C9B307E8FFFA855F9A6EF7A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import javax.persistence.Entity;

/**
 *
 * @author Paul
 */
@Entity
public class QChoice implements Serializable {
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
