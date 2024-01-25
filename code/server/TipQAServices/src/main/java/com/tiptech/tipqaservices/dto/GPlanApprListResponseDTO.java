// LINT_TAG BC752F5E77149B1E3A10C5EDE48C8889419B98BBAC8242FB0416E8D898E07AAD

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPlanAppr;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class GPlanApprListResponseDTO extends BaseDTO{
    private List<GPlanAppr> gPlanApprList;

    public List<GPlanAppr> getGPlanApprList() {
        return gPlanApprList;
    }

    public void setGPlanApprList(List<GPlanAppr> gPlanApprList) {
        this.gPlanApprList = gPlanApprList;
    }
}
