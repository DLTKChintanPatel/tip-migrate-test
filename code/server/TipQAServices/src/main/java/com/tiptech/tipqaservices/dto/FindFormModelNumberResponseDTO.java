/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GModelNumber;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormModelNumberResponseDTO extends BaseDTO{
    private List<GModelNumber> modelNumberList;

    public List<GModelNumber> getModelNumberList() {
        return modelNumberList;
    }

    public void setModelNumberList(List<GModelNumber> modelNumberList) {
        this.modelNumberList = modelNumberList;
    }
    
}
