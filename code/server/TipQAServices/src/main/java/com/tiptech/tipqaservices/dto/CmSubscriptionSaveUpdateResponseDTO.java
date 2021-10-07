// LINT_TAG 5F81579602C095FBF18A2929CF2D6277C7B977F195AA673AA6497FCE65104B53
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CmSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CmSubscriptionSaveUpdateResponseDTO extends BaseDTO {
    private CmSubscriptionInfoDTO cmSubscriptionRelation;

    public CmSubscriptionInfoDTO getCmSubscriptionRelation() {
        return cmSubscriptionRelation;
    }

    public void setCmSubscriptionRelation(CmSubscriptionInfoDTO cmSubscriptionRelation) {
        this.cmSubscriptionRelation = cmSubscriptionRelation;
    }
}
