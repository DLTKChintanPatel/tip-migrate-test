// LINT_TAG 3FED2DF3DBB0DD4DE03E00CF0D8BE6B4BFE9443D40AE049ADCE16938B2130F5D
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
