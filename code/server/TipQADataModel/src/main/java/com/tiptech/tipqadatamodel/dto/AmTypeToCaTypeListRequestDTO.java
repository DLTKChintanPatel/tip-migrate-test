// LINT_TAG 91FC369C63E5135C5A231CEE0B3A1A28E816A5A980A935A9EBF2687698C58046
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
