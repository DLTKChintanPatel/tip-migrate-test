// LINT_TAG A43EC8FDA3C28B72C200B3855985755ECB3982BDA24FA18F6C811AEEF1ED8A20
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Paul
 */
@IdClass(QChoiceId.class)
@Entity
@Table(name = "Q_CHOICE")
public class QChoice extends DomainBase {

    @Id
    @Column(name = "OP_ID", nullable = false, length = 30)
    private String opId;
    @Id
    @Column(name = "Q_VALUE", nullable = false, length = 81)
    private String qValue;
    @Column(name = "DISPLAY_KEY", length = 81)
    private String displayKey;
    @Column(name = "Q_ORDER", nullable = false)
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