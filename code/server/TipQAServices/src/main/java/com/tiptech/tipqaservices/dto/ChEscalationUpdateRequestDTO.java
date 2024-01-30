// LINT_TAG C8262771345291D7F24FBFEAB203E814464A08498E50B0FBD115791BA6C170D0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class ChEscalationUpdateRequestDTO extends BaseRequestDTO{
    private ChIdentification escalation;

    public void setEscalation(ChIdentification escalation) {
        this.escalation = escalation;
    }

    public ChIdentification getEscalation() {
        return escalation;
    }
}
