// LINT_TAG 692C878F5BA96C4CE39E560307ACFFCE74A153827542A167916AF02CECF9FBDB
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
public class ProductSubgroupListResponseDTO extends BaseDTO{
    private List<ChProductSubgroup> productSubgroupList;

    public List<ChProductSubgroup> getProductSubgroupList() {
        return productSubgroupList;
    }

    public void setProductSubgroupList(List<ChProductSubgroup> productSubgroupList) {
        this.productSubgroupList = productSubgroupList;
    }
}
