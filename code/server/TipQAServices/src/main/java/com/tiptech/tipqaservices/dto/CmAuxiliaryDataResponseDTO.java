// LINT_TAG 2514BDEFAE84172C98A084200F34ADB8D6F926D6A3B9D38630C95C25AAE50401
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmPwadmin;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmAuxiliaryDataResponseDTO extends BaseDTO {
    private CmPwadmin cmPwadmin;
    private List<GCategory> categoryList;

    public CmPwadmin getCmPwadmin() {
        return cmPwadmin;
    }

    public void setCmPwadmin(CmPwadmin cmPwadmin) {
        this.cmPwadmin = cmPwadmin;
    }

    public List<GCategory> getCategoryList() {
        return categoryList;
    }

    public void setCategoryList(List<GCategory> categoryList) {
        this.categoryList = categoryList;
    }
}
