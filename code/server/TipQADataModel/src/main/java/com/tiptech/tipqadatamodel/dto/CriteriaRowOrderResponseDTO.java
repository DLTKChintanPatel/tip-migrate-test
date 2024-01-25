/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class CriteriaRowOrderResponseDTO {
    private String processCode;
    private long rowOrder;

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public long getRowOrder() {
        return rowOrder;
    }

    public void setRowOrder(long rowOrder) {
        this.rowOrder = rowOrder;
    } 
}
