// LINT_TAG B9E8670BC738857338D5ADA57ED473C74B41E685224CCD74C1894BB5E9C70050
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
