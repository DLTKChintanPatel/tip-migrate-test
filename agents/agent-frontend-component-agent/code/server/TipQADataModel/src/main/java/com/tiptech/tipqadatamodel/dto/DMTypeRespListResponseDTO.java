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
 * @author CSD5597
 */
public class DMTypeRespListResponseDTO extends BaseDTO{
    
    private List<DmType> dmTypeList;


    public List<DmType> getDmTypeList() {
        return dmTypeList;
    }

    public void setDmTypeList(List<DmType> dmTypeList) {
        this.dmTypeList = dmTypeList;
    }
}
