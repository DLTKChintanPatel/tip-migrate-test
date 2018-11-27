// LINT_TAG E83A8C11E616D3A81345C9A4F1CC6C232C52CF174F7B9599CA63437E7153AEF5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Ryali
 */
public class DMCategoryListResponseDTO extends BaseDTO{
    
    private List<DmCategory> dmCategoryList;

    public DMCategoryListResponseDTO() {
    }

    public List<DmCategory> getDmCategoryList() {
        return dmCategoryList;
    }

    public void setDmCategoryList(List<DmCategory> dmCategoryList) {
        this.dmCategoryList = dmCategoryList;
    }
    
}
