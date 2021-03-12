// LINT_TAG F3691F3A8C995C3D7509282FCAA297BB0FEDDD822BBE4D0B48EB61B934C341D1
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeTypeCaTypeRel;

import java.util.List;

public class FmeCaTypeRelListResponseDTO extends BaseDTO {
    private List<FmeTypeCaTypeRel> fmeTypeCaTypeRelList;

    public List<FmeTypeCaTypeRel> getFmeTypeCaTypeRelList() {
        return fmeTypeCaTypeRelList;
    }

    public void setFmeTypeCaTypeRelList(List<FmeTypeCaTypeRel> fmeTypeCaTypeRelList) {
        this.fmeTypeCaTypeRelList = fmeTypeCaTypeRelList;
    }
}
