/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormProductGroupResponseDTO extends BaseDTO{
    private List<ChProductGroup> productGroup;

    public List<ChProductGroup> getProductGroup() {
        return productGroup;
    }

    public void setProductGroup(List<ChProductGroup> productGroup) {
        this.productGroup = productGroup;
    }
}
