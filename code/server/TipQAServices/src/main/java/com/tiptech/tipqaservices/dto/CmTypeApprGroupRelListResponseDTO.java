// LINT_TAG 9BE25F897A1DA2302F3079806D6A3BD3816890D4174863C86B31E7FE90CDC4A0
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
