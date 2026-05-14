// LINT_TAG 9842194B37755B0348B170A565A18F07560720364EB92D5B4B23812965EE86C7
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "SN_BOM_LOWER_EXT")
public class SnBomLowerExt  extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SN_BOM_LOWER_PK")
    private long snBomLowerPk;
    @Column(name = "TRACE_BY_INVENTORY_ITEM_NUMBER", nullable = false, length = 1)
    private String traceByInventoryItemNumber;
    @Column(name = "CURE_STEP_ORDER")
    private Long cureStepOrder;
    @Column(name = "CURE_SUB_STEP_ORDER")
    private Long cureSubStepOrder;
    @Column(name = "ORIG_BUSINESS_UNIT", length = 3)
    private String origBusinessUnit;
    @JsonIgnore
    @Transient
    private SnBomLower snBomLower;

    public void setSnBomLowerPk(long snBomLowerPk) {
        this.snBomLowerPk = snBomLowerPk;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }

    public void setSnBomLower(SnBomLower snBomLower) {
        this.snBomLower = snBomLower;
    }

    public long getSnBomLowerPk() {
        return snBomLowerPk;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public SnBomLower getSnBomLower() {
        return snBomLower;
    }

    public Long getCureStepOrder() {
        return cureStepOrder;
    }

    public void setCureStepOrder(Long cureStepOrder) {
        this.cureStepOrder = cureStepOrder;
    }

    public Long getCureSubStepOrder() {
        return cureSubStepOrder;
    }

    public void setCureSubStepOrder(Long cureSubStepOrder) {
        this.cureSubStepOrder = cureSubStepOrder;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}