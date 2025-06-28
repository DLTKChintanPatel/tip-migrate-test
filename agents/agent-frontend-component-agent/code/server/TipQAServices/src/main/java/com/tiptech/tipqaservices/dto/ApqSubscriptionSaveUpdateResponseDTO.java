// LINT_TAG 134B15297B6609345B1981A2C919A5B5A604E0E01F7DC3B44976F9E9FCB647AC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ApqSubscriptionSaveUpdateResponseDTO extends BaseDTO {
    private ApqSubscriptionInfoDTO apqSubscriptionRelation;

    public ApqSubscriptionInfoDTO getApqSubscriptionRelation() {
        return apqSubscriptionRelation;
    }

    public void setApqSubscriptionRelation(ApqSubscriptionInfoDTO apqSubscriptionRelation) {
        this.apqSubscriptionRelation = apqSubscriptionRelation;
    }
}
