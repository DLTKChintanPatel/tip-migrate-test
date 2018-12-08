// LINT_TAG 7FBA8C5045844BDA747F64DEBCE54CDA9B6C2A364909EE3F7FCB7DC9699A18F5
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
public class AmTypeToCaTypeListRequestDTO extends BaseRequestDTO {
    private String amType;

    public AmTypeToCaTypeListRequestDTO() {
    }

    public AmTypeToCaTypeListRequestDTO(String amType) {
        this.amType = amType;
    }
    
    public String getAmType() {
        return amType;
    }

    public void setAmType(String amType) {
        this.amType = amType;
    }
}
