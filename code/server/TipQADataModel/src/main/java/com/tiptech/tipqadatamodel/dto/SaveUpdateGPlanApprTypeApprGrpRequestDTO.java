// LINT_TAG 88CDE23B88E57FDF8AD30167A1F4A8BE5B5516DF24153C999965FA2045C5B54E

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GPlanApprTypeApprGrp;
import java.util.List;

public class SaveUpdateGPlanApprTypeApprGrpRequestDTO extends BaseRequestDTO{
    List<GPlanApprTypeApprGrp> planApprTypeApprGrpList;

    public List<GPlanApprTypeApprGrp> getPlanApprTypeApprGrpList() {
        return planApprTypeApprGrpList;
    }

    public void setPlanApprTypeApprGrpList(List<GPlanApprTypeApprGrp> planApprTypeApprGrpList) {
        this.planApprTypeApprGrpList = planApprTypeApprGrpList;
    }
}
