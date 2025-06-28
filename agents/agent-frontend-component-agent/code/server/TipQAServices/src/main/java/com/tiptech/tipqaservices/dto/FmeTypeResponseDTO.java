// LINT_TAG 17A285EAF020A4386F7FF747A48EAE73746BAFF2E863B5772C9A1D79C7DA60E9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class FmeTypeResponseDTO extends BaseDTO {
    private List<FmeType> fmeTypeList;

    public List<FmeType> getFmeTypeList() {
        return fmeTypeList;
    }

    public void setFmeTypeList(List<FmeType> fmeTypeList) {
        this.fmeTypeList = fmeTypeList;
    }
}
