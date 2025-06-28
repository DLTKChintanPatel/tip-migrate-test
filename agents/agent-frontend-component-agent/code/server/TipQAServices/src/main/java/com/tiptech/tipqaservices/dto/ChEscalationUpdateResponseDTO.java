// LINT_TAG DA69ACFFBDB65368E12B6012B766C7DA5EA3CE65FD6F9C1BB5F104A32060866
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class ChEscalationUpdateResponseDTO extends BaseDTO{
    private ChIdentification escalation;

    public void setEscalation(ChIdentification escalation) {
        this.escalation = escalation;
    }

    public ChIdentification getEscalation() {
        return escalation;
    }
}
