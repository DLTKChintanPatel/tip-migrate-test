// LINT_TAG 78D26E728BA98FBBAC4017DEAF1C2573834A4C7F872EEC8A713BD4F4A51D90B6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmTypeListResponseDTO extends BaseDTO {
    private List<CmType> cmTypeList;

    public List<CmType> getCmTypeList() {
        return cmTypeList;
    }

    public void setCmTypeList(List<CmType> cmTypeList) {
        this.cmTypeList = cmTypeList;
    }
}
