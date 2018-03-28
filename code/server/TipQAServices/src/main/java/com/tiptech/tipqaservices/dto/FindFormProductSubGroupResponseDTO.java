/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormProductSubGroupResponseDTO extends BaseDTO{
    
    private List<ChProductSubgroup> productSubGroup;

    public List<ChProductSubgroup> getProductSubGroup() {
        return productSubGroup;
    }

    public void setProductSubGroup(List<ChProductSubgroup> productSubGroup) {
        this.productSubGroup = productSubGroup;
    }
}
