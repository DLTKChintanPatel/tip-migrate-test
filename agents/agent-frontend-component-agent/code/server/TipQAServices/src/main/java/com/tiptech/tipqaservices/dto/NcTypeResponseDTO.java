/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class NcTypeResponseDTO extends BaseDTO{
    private String typeCode;
    private String typeDesc;

    public String getNcTypeCode() {
        return typeCode;
    }

    public void setNcTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public String getNcTypeDesc() {
        return typeDesc;
    }

    public void setNcTypeDesc(String ncTypeDesc) {
        this.typeDesc = ncTypeDesc;
    }
}
