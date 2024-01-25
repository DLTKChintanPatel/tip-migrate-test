// LINT_TAG E0FAAE8F193DDE2E5F913BA6660CE39E214865A4EC301AE9F4F9BFAFF01AEB21
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmEngChngReqRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmEngChngReqRelListResponseDTO extends BaseDTO {
    private List<CmEngChngReqRelDTO> cmEngChngReqRelList;

    public List<CmEngChngReqRelDTO> getCmEngChngReqRelList() {
        return cmEngChngReqRelList;
    }

    public void setCmEngChngReqRelList(List<CmEngChngReqRelDTO> cmEngChngReqRelList) {
        this.cmEngChngReqRelList = cmEngChngReqRelList;
    }
}
