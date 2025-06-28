// LINT_TAG 884E415A7C08F12A8CED8DC9E8B66B5E781053DAC67CE60B427D2CB5E6B8F1F0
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
