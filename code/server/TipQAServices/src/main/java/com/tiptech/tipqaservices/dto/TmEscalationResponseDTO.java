// LINT_TAG 96BF58B2567380D2B8F03A0078E3AAD619D23B962DA48A9EC115AEF0CF326007
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class TmEscalationResponseDTO extends BaseDTO{
    private List<GSkillsToEmp> escalationList;

    public void setEscalationList(List<GSkillsToEmp> escalationList) {
        this.escalationList = escalationList;
    }

    public List<GSkillsToEmp> getEscalationList() {
        return escalationList;
    }
}
