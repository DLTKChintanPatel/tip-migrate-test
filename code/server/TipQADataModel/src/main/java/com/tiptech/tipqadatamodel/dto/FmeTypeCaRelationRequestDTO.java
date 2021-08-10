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
public class FmeTypeCaRelationRequestDTO extends BaseRequestDTO{
    private String fmeType;
    private long fmeTypeRev;

    public String getFmeType() {
        return fmeType;
    }

    public void setFmeType(String fmeType) {
        this.fmeType = fmeType;
    }

    public FmeTypeCaRelationRequestDTO() {
    }

    public FmeTypeCaRelationRequestDTO(String fmeType) {
        this.fmeType = fmeType;
    }

    public long getFmeTypeRev() {
        return fmeTypeRev;
    }

    public void setFmeTypeRev(long fmeTypeRev) {
        this.fmeTypeRev = fmeTypeRev;
    }
}
