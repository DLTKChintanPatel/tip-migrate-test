// LINT_TAG 1518933C7709325BC5F94B8BCF71CE34B739DD8D4130A61CA32CCB68FC40E7BF
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeType;

import java.util.List;

public class FmeTypeListResponseDTO extends BaseDTO{
    private List<FmeType> fmeTypeList;

    public List<FmeType> getFmeTypeList() {
        return fmeTypeList;
    }

    public void setFmeTypeList(List<FmeType> fmeTypeList) {
        this.fmeTypeList = fmeTypeList;
    }
}
