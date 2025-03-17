// LINT_TAG 7835B256883FE7408FB8B2909346840EFB13C9ECEBE36A54BCC3099F7C14E82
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
public class NcTypeCaRelationRequestDTO extends BaseRequestDTO{
    private String ncType;
    private long ncTypeRev;

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public long getNcTypeRev() {
        return ncTypeRev;
    }

    public void setNcTypeRev(long ncTypeRev) {
        this.ncTypeRev = ncTypeRev;
    }

    public NcTypeCaRelationRequestDTO() {
    }

    public NcTypeCaRelationRequestDTO(String ncType) {
        this.ncType = ncType;
    }
}
