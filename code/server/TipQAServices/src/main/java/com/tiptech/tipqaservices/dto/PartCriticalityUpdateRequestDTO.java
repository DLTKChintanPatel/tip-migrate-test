// LINT_TAG 3F7E126B360A702F955E5173CD5E00D60F29E2CBB5944A2381114805F0CD4F1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class PartCriticalityUpdateRequestDTO extends BaseRequestDTO {
    private GPartCriticality partCriticality;
    private boolean isNew;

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
}
