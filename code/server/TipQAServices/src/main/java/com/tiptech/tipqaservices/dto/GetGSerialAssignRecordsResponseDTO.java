// LINT_TAG 8C27B2FF5292DA364382C76A2018DD5485DBC42F8A3E3FE3CD481368BFC4EEA8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderDTO;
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
    private List<AssignedSerialNumberForWorkOrderDTO> gSerialSelectedListWithConfig;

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

    public List<AssignedSerialNumberForWorkOrderDTO> getgSerialSelectedListWithConfig() {
        return gSerialSelectedListWithConfig;
    }

    public void setgSerialSelectedListWithConfig(List<AssignedSerialNumberForWorkOrderDTO> gSerialSelectedListWithConfig) {
        this.gSerialSelectedListWithConfig = gSerialSelectedListWithConfig;
    }
}
