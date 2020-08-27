// LINT_TAG C4F3605E598FBE421BB5C607EC1FBB69B0AAFC66936474CA9C85A4DAE0DA9867
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetGSerialAssignRecordsResponseDTO extends BaseDTO{
    private List<GSerialAssign> gSerialAssignList;
    private boolean serializedWorkOrder;
    private List<String> gSerialUnassigned;
    private List<String> gSerialSelectedList;

    public List<String> getgSerialUnassigned() {
        return gSerialUnassigned;
    }

    public void setgSerialUnassigned(List<String> gSerialUnassigned) {
        this.gSerialUnassigned = gSerialUnassigned;
    }

    public List<GSerialAssign> getgSerialAssignList() {
        return gSerialAssignList;
    }

    public void setgSerialAssignList(List<GSerialAssign> gSerialAssignList) {
        this.gSerialAssignList = gSerialAssignList;
    }

    public boolean isSerializedWorkOrder() {
        return serializedWorkOrder;
    }

    public void setSerializedWorkOrder(boolean serializedWorkOrder) {
        this.serializedWorkOrder = serializedWorkOrder;
    }

    public List<String> getgSerialSelectedList() {
        return gSerialSelectedList;
    }

    public void setgSerialSelectedList(List<String> gSerialSelectedList) {
        this.gSerialSelectedList = gSerialSelectedList;
    }
}
