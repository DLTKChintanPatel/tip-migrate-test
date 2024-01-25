// LINT_TAG F3691F3A8C995C3D7509282FCAA297BB0FEDDD822BBE4D0B48EB61B934C341D1
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;

import java.util.List;

public class RskCaTypeRelListResponseDTO extends BaseDTO {
    private List<RskTypeCaTypeRel> rskTypeCaTypeRelList;

    public List<RskTypeCaTypeRel> getRskTypeCaTypeRelList() {
        return rskTypeCaTypeRelList;
    }

    public void setRskTypeCaTypeRelList(List<RskTypeCaTypeRel> rskTypeCaTypeRelList) {
        this.rskTypeCaTypeRelList = rskTypeCaTypeRelList;
    }
}
