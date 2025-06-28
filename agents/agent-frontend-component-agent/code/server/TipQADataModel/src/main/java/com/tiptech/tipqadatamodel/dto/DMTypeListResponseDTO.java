// LINT_TAG 4EB7AD0956A19A94DB1A82E0FF1073CFE6B91AA37514A8CB611FBCE945167C51
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmType;
import java.util.List;

/**
 *
 * @author Anand
 */
public class DMTypeListResponseDTO extends BaseDTO{
    
    private List<DmType> dmTypeList;

    public List<DmType> getDmTypeList() {
        return dmTypeList;
    }

    public void setDmTypeList(List<DmType> dmTypeList) {
        this.dmTypeList = dmTypeList;
    }

    @Override
    public String toString() {
        return "DMTypeListResponseDTO{" + "dmTypeList=" + dmTypeList + '}';
    }
    
    
}
