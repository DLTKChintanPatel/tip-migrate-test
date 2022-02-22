// LINT_TAG 15DA8E32B563A64787436C1F741C6E9CC1E80C92D07DEB660658D7D979F8E692
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class PartCriticalityUpdateRequestDTO extends BaseRequestDTO {
    private GPartCriticality partCriticality;
    private boolean isNew;
    @JsonProperty("isReactivating")
    private boolean isReactivating;

    public GPartCriticality getPartCriticality() {
        return partCriticality;
    }

    public void setPartCriticality(GPartCriticality partCriticality) {
        this.partCriticality = partCriticality;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isReactivating() {
        return isReactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
