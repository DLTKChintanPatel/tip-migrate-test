// LINT_TAG B8270F091AE07E6E4799A8EAAB03F10BCB57FFC9BD6BA3FDD590C913044AEBDA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmTypeCaTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmTypeCaTypeRelListResponseDTO extends BaseDTO {
    private List<CmTypeCaTypeRel> cmTypeCaTypeRelList;

    public List<CmTypeCaTypeRel> getCmTypeCaTypeRelList() {
        return cmTypeCaTypeRelList;
    }

    public void setCmTypeCaTypeRelList(List<CmTypeCaTypeRel> cmTypeCaTypeRelList) {
        this.cmTypeCaTypeRelList = cmTypeCaTypeRelList;
    }
}
