// LINT_TAG D1DA0426017219D80F78470EF4E4AC3416CA44DF4355D03BEE656658F085DFBA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CmTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmTypeApprGroupRelListResponseDTO extends BaseDTO {
    private List<CmTypeApprGroupRelDTO> cmTypeApprGroupRelList;

    public List<CmTypeApprGroupRelDTO> getCmTypeApprGroupRelList() {
        return cmTypeApprGroupRelList;
    }

    public void setCmTypeApprGroupRelList(List<CmTypeApprGroupRelDTO> cmTypeApprGroupRelList) {
        this.cmTypeApprGroupRelList = cmTypeApprGroupRelList;
    }
}
