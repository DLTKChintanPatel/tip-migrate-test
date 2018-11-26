// LINT_TAG F4F5DA70DD677C14A1D227FC8EFA30FE2DEF8E8A887E2CD3370F72BCE246501C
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
