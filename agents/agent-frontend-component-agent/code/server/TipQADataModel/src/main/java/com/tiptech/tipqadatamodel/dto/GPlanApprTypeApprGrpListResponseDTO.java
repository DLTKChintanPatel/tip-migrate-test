// LINT_TAG 57D0B0CA22630894F2D3AB9C3B4065C0322CE56438A64B738FDEC9B31E43F406

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GPlanApprTypeApprGrp;
import java.util.List;


public class GPlanApprTypeApprGrpListResponseDTO extends BaseDTO{
    private List<GPlanApprTypeApprGrp> gPlanApprTypeApprGrpList;

    public List<GPlanApprTypeApprGrp> getGPlanApprTypeApprGrpList() {
        return gPlanApprTypeApprGrpList;
    }

    public void setGPlanApprTypeApprGrpList(List<GPlanApprTypeApprGrp> gPlanApprTypeApprGrpList) {
        this.gPlanApprTypeApprGrpList = gPlanApprTypeApprGrpList;
    }
}
