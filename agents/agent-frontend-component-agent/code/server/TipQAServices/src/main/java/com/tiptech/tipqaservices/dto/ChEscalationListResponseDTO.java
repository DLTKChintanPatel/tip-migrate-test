// LINT_TAG B80C3DFA4D51BBEAA0B8266CB4B81D38D566CC85CCAAA61B9AE4257E65222D7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ChEscalationListResponseDTO extends BaseDTO{
    private List<ChIdentification> escalationList;

    public void setEscalationList(List<ChIdentification> escalationList) {
        this.escalationList = escalationList;
    }

    public List<ChIdentification> getEscalationList() {
        return escalationList;
    }
}
