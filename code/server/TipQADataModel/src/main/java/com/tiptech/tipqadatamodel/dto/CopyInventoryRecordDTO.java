// LINT_TAG 73442C167D0401DA90FDD659F7C09B221D81B65C097AD044958E2BFD723A63E8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author Enosis
 */
public class CopyInventoryRecordDTO {
    private long recordNumber;
    private BigDecimal initialContainerQty;
    private String container;

    public long getRecordNumber() {
        return recordNumber;
    }

    public void setRecordNumber(long recordNumber) {
        this.recordNumber = recordNumber;
    }

    public BigDecimal getInitialContainerQty() {
        return initialContainerQty;
    }

    public void setInitialContainerQty(BigDecimal initialContainerQty) {
        this.initialContainerQty = initialContainerQty;
    }

    public String getContainer() {
        return container;
    }

    public void setContainer(String container) {
        this.container = container;
    }
}