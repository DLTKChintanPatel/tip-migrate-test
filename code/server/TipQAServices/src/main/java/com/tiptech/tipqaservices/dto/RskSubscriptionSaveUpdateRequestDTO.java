// LINT_TAG ED158B345C7839832121A391B48F2F37EA2A86BEF051ABF4F418EE3D993D4C9B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskSubscriptionInfoDTO;

public class RskSubscriptionSaveUpdateRequestDTO extends BaseRequestDTO {
    private RskSubscriptionInfoDTO rskSubscriptionRelation;
    private Boolean isNew;

    public RskSubscriptionInfoDTO getRskSubscriptionRelation() {
        return rskSubscriptionRelation;
    }

    public void setRskSubscriptionRelation(RskSubscriptionInfoDTO rskSubscriptionRelation) {
        this.rskSubscriptionRelation = rskSubscriptionRelation;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
