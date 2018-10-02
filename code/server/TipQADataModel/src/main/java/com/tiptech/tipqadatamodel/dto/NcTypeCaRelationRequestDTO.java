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

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public NcTypeCaRelationRequestDTO() {
    }

    public NcTypeCaRelationRequestDTO(String ncType) {
        this.ncType = ncType;
    }
}
