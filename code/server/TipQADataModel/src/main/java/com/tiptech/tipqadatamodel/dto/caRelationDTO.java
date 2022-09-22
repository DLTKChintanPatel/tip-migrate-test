// LINT_TAG 5A94637E00F96843D7A4B1F974A7BEEB744CA74E2AEAC9E21ED2ED9D52670C0C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcTypeCaTypeRel;

/**
 *
 * @author rs
 */
public class caRelationDTO {
    private String type;
    private String typeDesc;
    private String businessUnit;
    private String origBusinessUnit;
    
    public caRelationDTO() {}
    
    public caRelationDTO(NcTypeCaTypeRel ncTypeCaTypeRel, String typeDesc) {
        this.type = ncTypeCaTypeRel.getCaType();
        this.typeDesc = typeDesc;
        this.businessUnit = ncTypeCaTypeRel.getBusinessUnit();
        this.origBusinessUnit = ncTypeCaTypeRel.getOrigBusinessUnit();
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getTypeDesc() {
        return typeDesc;
    }

    public void setTypeDesc(String typeDesc) {
        this.typeDesc = typeDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}
