// LINT_TAG E9504C5D9517447C7C923C40397C95561CAEB4CF025A8AEF482D2E138D73BA90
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
