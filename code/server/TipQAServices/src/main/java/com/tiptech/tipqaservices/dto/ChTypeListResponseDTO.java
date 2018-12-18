// LINT_TAG 76F6B194109A2D691D8C83724B487C20B3A17D1AB1351EBBD74B01A263528B9A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ChTypeListResponseDTO extends BaseDTO {
    
    private List<ChType> chTypeList;

    public List<ChType> getChTypeList() {
        return chTypeList;
    }

    public void setChTypeList(List<ChType> chTypeList) {
        this.chTypeList = chTypeList;
    }
    
}
