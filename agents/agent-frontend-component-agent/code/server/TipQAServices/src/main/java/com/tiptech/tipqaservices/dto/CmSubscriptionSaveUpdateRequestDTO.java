// LINT_TAG FB171C7DA26F95EDD99D43A9AEA5DE5E89F1665B0097687152DE6F05DD38BA0D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CmSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmSubscriptionSaveUpdateRequestDTO extends BaseRequestDTO {
    private CmSubscriptionInfoDTO cmSubscriptionRelation;
    private Boolean isNew;

    public CmSubscriptionInfoDTO getCmSubscriptionRelation() {
        return cmSubscriptionRelation;
    }

    public void setCmSubscriptionRelation(CmSubscriptionInfoDTO cmSubscriptionRelation) {
        this.cmSubscriptionRelation = cmSubscriptionRelation;
    }

    public Boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(Boolean aNew) {
        isNew = aNew;
    }
}
