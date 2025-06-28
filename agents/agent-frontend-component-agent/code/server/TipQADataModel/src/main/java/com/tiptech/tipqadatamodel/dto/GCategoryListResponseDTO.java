// LINT_TAG EAA308CD4B365AC3205754413C50F2C8BDE88C0FBCA2392D9F52E364C870252F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCategory;

import java.util.List;

public class GCategoryListResponseDTO extends BaseDTO {
    List<GCategory> gCategoryList;

    public List<GCategory> getgCategoryList() {
        return gCategoryList;
    }

    public void setgCategoryList(List<GCategory> gCategoryList) {
        this.gCategoryList = gCategoryList;
    }
}
