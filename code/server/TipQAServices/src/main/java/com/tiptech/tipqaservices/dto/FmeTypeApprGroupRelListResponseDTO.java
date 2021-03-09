// LINT_TAG F1162AEA32433FDEC7BAF39E0E34CB180934C00A15E5F6B7CDD2A18668D87DA8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FmeTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class FmeTypeApprGroupRelListResponseDTO extends BaseDTO {
    private List<FmeTypeApprGroupRelDTO> fmeTypeApprGroupRelList;

    public List<FmeTypeApprGroupRelDTO> getFmeTypeApprGroupRelList() {
        return fmeTypeApprGroupRelList;
    }

    public void setFmeTypeApprGroupRelList(List<FmeTypeApprGroupRelDTO> fmeTypeApprGroupRelList) {
        this.fmeTypeApprGroupRelList = fmeTypeApprGroupRelList;
    }
}
