// LINT_TAG 82F3A248FC372A21EA82DE490B7735CEAF542BA1DAABAC6F90B17F2B0F879A76

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.OpCritRequiredTools;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class OpCriteriaReqToolListResponseDTO extends BaseDTO{
    private List<OpCritRequiredTools> opCritRequiredToolList;

    public List<OpCritRequiredTools> getOpCritRequiredToolList() {
        return opCritRequiredToolList;
    }

    public void setOpCritRequiredToolList(List<OpCritRequiredTools> opCritRequiredToolList) {
        this.opCritRequiredToolList = opCritRequiredToolList;
    }
}
