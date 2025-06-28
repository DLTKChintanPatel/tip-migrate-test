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
 * @author CSD5597
 */
public class DmTypeToCatRelResponseDTO extends BaseDTO{
    
     private List<DmTypeToCatRel> dmTypeToCatRelList;

    public List<DmTypeToCatRel> getDmTypeToCatRelList() {
        return dmTypeToCatRelList;
    }

    public void setDmTypeToCatRelList(List<DmTypeToCatRel> dmTypeToCatRelList) {
        this.dmTypeToCatRelList = dmTypeToCatRelList;
    }
     
}
