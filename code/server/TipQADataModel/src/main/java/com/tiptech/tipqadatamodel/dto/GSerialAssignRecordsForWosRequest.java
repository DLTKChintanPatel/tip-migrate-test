// LINT_TAG 72A9B9B75FA1392A3A16285A6A83D462B8D2A5B37AD3FA5DB499A0021283E2A1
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
