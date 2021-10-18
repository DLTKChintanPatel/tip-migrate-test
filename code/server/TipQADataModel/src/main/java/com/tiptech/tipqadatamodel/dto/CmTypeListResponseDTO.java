// LINT_TAG 3F2CF9B8BC85FC564BB493822668AA6CCD4A3631FC7C1EF344C92A2524E57902
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmType;

import java.util.List;

public class CmTypeListResponseDTO extends BaseDTO{
    private List<CmType> cmTypeList;

    public List<CmType> getCmTypeList() {
        return cmTypeList;
    }

    public void setCmTypeList(List<CmType> cmTypeList) {
        this.cmTypeList = cmTypeList;
    }
}
