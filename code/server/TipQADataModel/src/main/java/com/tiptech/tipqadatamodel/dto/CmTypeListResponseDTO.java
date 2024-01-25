// LINT_TAG E2F7C3E2FA6FC0020AEE21C3F47D9D6F1E54C5B2D4A504E8D4181876348F8390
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
