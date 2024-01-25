// LINT_TAG 1B5548317BF43D70A4D419676E43F10BD5FA0CEF99D8B931183AB5D905158894
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcSubscriptionRelation;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class NcSubscriptionSaveRequestDTO extends BaseRequestDTO {

    private NcSubscriptionRelation relation;

    public NcSubscriptionRelation getRelation() {
        return relation;
    }

    public void setRelation(NcSubscriptionRelation relation) {
        this.relation = relation;
    }

}
