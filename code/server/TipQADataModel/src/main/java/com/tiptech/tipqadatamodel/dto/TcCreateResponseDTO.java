// LINT_TAG 3737CA78DA4E79C56242651A841D1656C8714624EA386C158774B1405EA906B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import java.util.List;

/**
 *
 * @author Anand
 */
public class TcCreateResponseDTO extends BaseDTO{
    
    private List<SnUpperLevel> snUpperLevelList;
    private List<AssignedSerialNumberForWorkOrderDTO> assignedSerialNumberList;
    private List<RiTransactDTO> receiverSerialNumberList;
    private List<String> invalidSerialList;
    private boolean askToContinue;
    private List<SnBomUpper> snBomUpperList;
    private String ulPartRev;

    public List<SnUpperLevel> getSnUpperLevelList() {
        return snUpperLevelList;
    }

    public void setSnUpperLevelList(List<SnUpperLevel> snUpperLevelList) {
        this.snUpperLevelList = snUpperLevelList;
    }

    public List<AssignedSerialNumberForWorkOrderDTO> getAssignedSerialNumberList() {
        return assignedSerialNumberList;
    }

    public void setAssignedSerialNumberList(List<AssignedSerialNumberForWorkOrderDTO> assignedSerialNumberList) {
        this.assignedSerialNumberList = assignedSerialNumberList;
    }

    public boolean isAskToContinue() {
        return askToContinue;
    }

    public void setAskToContinue(boolean askToContinue) {
        this.askToContinue = askToContinue;
    }

    public List<String> getInvalidSerialList() {
        return invalidSerialList;
    }

    public void setInvalidSerialList(List<String> invalidSerialList) {
        this.invalidSerialList = invalidSerialList;
    }

    public List<SnBomUpper> getSnBomUpperList() {
        return snBomUpperList;
    }

    public void setSnBomUpperList(List<SnBomUpper> snBomUpperList) {
        this.snBomUpperList = snBomUpperList;
    }

    public String getUlPartRev() {
        return ulPartRev;
    }

    public void setUlPartRev(String ulPartRev) {
        this.ulPartRev = ulPartRev;
    }

    public List<RiTransactDTO> getReceiverSerialNumberList() {
        return receiverSerialNumberList;
    }

    public void setReceiverSerialNumberList(List<RiTransactDTO> receiverSerialNumberList) {
        this.receiverSerialNumberList = receiverSerialNumberList;
    }
    
}
