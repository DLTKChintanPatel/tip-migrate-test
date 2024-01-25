// LINT_TAG C7DC154B2855484757B9B169ABE6EDF2C166F06B68D275D779E5D3BC21441C0E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationDTO;

public class TCMWOValidateResponseDTO extends BaseDTO {
    
    TCMWORelationDTO tcmWoRelation;

    public TCMWORelationDTO getTcmWoRelation() {
        return tcmWoRelation;
    }

    public void setTcmWoRelation(TCMWORelationDTO tcmWoRelation) {
        this.tcmWoRelation = tcmWoRelation;
    }
}
