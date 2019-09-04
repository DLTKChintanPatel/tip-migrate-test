// LINT_TAG 94EE7D8CE9B9C25D63BC0193EDB0D328B6DFAB699BFE87426330093ADE20AA51
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class GSerialAssignRecordsForWosRequest extends BaseRequestDTO {
    private Long ncsn;

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }
}
