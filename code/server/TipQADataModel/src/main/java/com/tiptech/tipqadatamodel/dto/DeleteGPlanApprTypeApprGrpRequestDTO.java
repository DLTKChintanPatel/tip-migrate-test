// LINT_TAG C68DD3B9B7B65C30902FA46ADCA276EE226CB6A3F1A5C07D6C07E2F6D0F9CC57

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GPlanApprTypeApprGrp;

public class DeleteGPlanApprTypeApprGrpRequestDTO extends BaseRequestDTO{
    private GPlanApprTypeApprGrp gplanApprTypeApprGrp;

    public GPlanApprTypeApprGrp getGplanApprTypeApprGrp() {
        return gplanApprTypeApprGrp;
    }

    public void setGplanApprTypeApprGrp(GPlanApprTypeApprGrp gplanApprTypeApprGrp) {
        this.gplanApprTypeApprGrp = gplanApprTypeApprGrp;
    }
}
