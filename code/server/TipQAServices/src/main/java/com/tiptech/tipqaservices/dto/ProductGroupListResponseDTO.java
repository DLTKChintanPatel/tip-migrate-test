// LINT_TAG A5F0F2A8B05AE9DA0DB5840A367C2E955D1A90CE62110DB768FF2CDED1644280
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
public class ProductGroupListResponseDTO extends BaseDTO{
    private List<ChProductGroup> productGroupList;

    public List<ChProductGroup> getProductGroupList() {
        return productGroupList;
    }

    public void setProductGroupList(List<ChProductGroup> productGroupList) {
        this.productGroupList = productGroupList;
    }
}
