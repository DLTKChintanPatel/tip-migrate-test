// LINT_TAG 918BAFEFA9A9C4ADA6704DE930F99EA819653C06E9C14EE11E70D80B6C372B5
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GSerialAssignListResponseDTO extends BaseDTO {

    private List<GSerialAssign> gSerialAssignList;

    public GSerialAssignListResponseDTO() {
    }

    public List<GSerialAssign> getgSerialAssignList() {
        return gSerialAssignList;
    }

    public void setgSerialAssignList(List<GSerialAssign> gSerialAssignList) {
        this.gSerialAssignList = gSerialAssignList;
    }

}
