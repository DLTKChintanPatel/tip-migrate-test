/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import java.util.List;

/**
 *
 * @author Vinod Odapally
 */
public class DmTypeToCatRelRequestDTO {
    
    
    private String dmTypeCode;
    
    private String businessUnit;

    private List<DmTypeToCatRel> dmTypeToCatRelList;

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<DmTypeToCatRel> getDmTypeToCatRelList() {
        return dmTypeToCatRelList;
    }

    public void setDmTypeToCatRelList(List<DmTypeToCatRel> dmTypeToCatRelList) {
        this.dmTypeToCatRelList = dmTypeToCatRelList;
    }
    
}
