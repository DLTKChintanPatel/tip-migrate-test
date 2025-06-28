// LINT_TAG 59BE4D0B9D4C7D5772950CCEACD72A3C5FC6D699C2073DD5C51FC6A56A57BAAB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class GetActiveTypeListRequestDTO {
    
    private String typeIdentifier;
    private String businessUnit;

    public String getTypeIdentifier() {
        return typeIdentifier;
    }

    public void setTypeIdentifier(String typeIdentifier) {
        this.typeIdentifier = typeIdentifier;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
