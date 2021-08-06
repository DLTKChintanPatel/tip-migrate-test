// LINT_TAG CDAFC6C14CA9C3520800F00C91B45D5B300142E436A925CAB3D0453096437AF6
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
