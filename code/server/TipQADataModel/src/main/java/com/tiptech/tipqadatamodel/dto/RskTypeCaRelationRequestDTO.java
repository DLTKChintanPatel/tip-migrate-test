// LINT_TAG EE32338EDAC8811680830C320584226800C6AB3E256198863B51D5AB5C01DC14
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
public class RskTypeCaRelationRequestDTO extends BaseRequestDTO{
    private String rskType;
    private long rskTypeRev;

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
    }

    public RskTypeCaRelationRequestDTO() {
    }

    public RskTypeCaRelationRequestDTO(String rskType) {
        this.rskType = rskType;
    }

    public long getRskTypeRev() {
        return rskTypeRev;
    }

    public void setRskTypeRev(long rskTypeRev) {
        this.rskTypeRev = rskTypeRev;
    }
}
