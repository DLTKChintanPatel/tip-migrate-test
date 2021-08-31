// LINT_TAG C53007426DBF57DB9E88BA63A8BEB8304808DD82DE58E2CCC586FE070C91BE65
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
