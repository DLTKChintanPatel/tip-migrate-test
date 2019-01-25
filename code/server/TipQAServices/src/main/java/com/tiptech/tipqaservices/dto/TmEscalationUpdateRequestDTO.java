// LINT_TAG A52D67E5F1C8F49F9634B56D51F839BC5E62C08C9F13B835C7F78F739CDDB5ED
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class TmEscalationUpdateRequestDTO extends BaseRequestDTO{
    private GSkillsToEmp escalation;

    public void setEscalation(GSkillsToEmp escalation) {
        this.escalation = escalation;
    }

    public GSkillsToEmp getEscalation() {
        return escalation;
    }
}
