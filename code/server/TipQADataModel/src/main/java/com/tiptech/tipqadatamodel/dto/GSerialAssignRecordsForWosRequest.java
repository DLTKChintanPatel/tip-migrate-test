// LINT_TAG 90C5DB4B81A95E831499C969732BBBA822005BC8B1DD01C791B56882066462C0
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
