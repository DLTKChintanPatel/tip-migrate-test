// LINT_TAG FC2DD00A1FAB272CD36D81C789F8ACD56B889450FD81997803CEF58F84E3AE41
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
