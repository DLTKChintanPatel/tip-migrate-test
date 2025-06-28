// LINT_TAG 45F7FA89D2EF81D72D3DEB652F9FA39CC7FEA4CE9B20A0BF4B51EEE71ABE471F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import org.springframework.beans.BeanUtils;

import java.math.BigDecimal;

/**
 *
 * @author CSD5597
 */
public class DmTypeToCategoryRelRequestDTO {
    
    private BigDecimal dmTypeToCatRelPk;
     private String dmTypeCode;
     private String dmCategory;
     private String businessUnit;
     private String categoryDesc;
     private String origBusinessUnit;
    
      public DmTypeToCategoryRelRequestDTO(Object[] element) {
        this.dmTypeToCatRelPk = (BigDecimal) element[0];
        this.dmTypeCode = (String) element[1];
        this.dmCategory = (String) element[2];
        this.businessUnit = (String) element[3];
        this.categoryDesc = (String) element[4];
    }

    public DmTypeToCategoryRelRequestDTO(DmTypeToCatRel dmTypeToCatRel, String categoryDesc) {
        BeanUtils.copyProperties(dmTypeToCatRel, this);
        this.categoryDesc = categoryDesc;
    }

    public BigDecimal getDmTypeToCatRelPk() {
        return dmTypeToCatRelPk;
    }

    public void setDmTypeToCatRelPk(BigDecimal dmTypeToCatRelPk) {
        this.dmTypeToCatRelPk = dmTypeToCatRelPk;
    }

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public String getDmCategory() {
        return dmCategory;
    }

    public void setDmCategory(String dmCategory) {
        this.dmCategory = dmCategory;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCategoryDesc() {
        return categoryDesc;
    }

    public void setCategoryDesc(String categoryDesc) {
        this.categoryDesc = categoryDesc;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}
