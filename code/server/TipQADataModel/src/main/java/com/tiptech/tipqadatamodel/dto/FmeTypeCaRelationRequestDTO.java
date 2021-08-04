// LINT_TAG 83F11DEDD0BB46719201A6CEEACE29CC8A4A4A1317E474428781C8DE4A0BF3C2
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
}
