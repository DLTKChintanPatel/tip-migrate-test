// LINT_TAG C8C58E3B11F4CC9B71733AD65A00E7CBBC80E8D36A1256D7DA49D488C91EE07C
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
