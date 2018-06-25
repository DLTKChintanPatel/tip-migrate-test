/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class TcCreateResponseDTO extends BaseDTO{
    
    private List<SnUpperLevel> snUpperLevelList;
    private List<GSerialAssign> gSerialAssignList;

    public List<SnUpperLevel> getSnUpperLevelList() {
        return snUpperLevelList;
    }

    public void setSnUpperLevelList(List<SnUpperLevel> snUpperLevelList) {
        this.snUpperLevelList = snUpperLevelList;
    }

    public List<GSerialAssign> getgSerialAssignList() {
        return gSerialAssignList;
    }

    public void setgSerialAssignList(List<GSerialAssign> gSerialAssignList) {
        this.gSerialAssignList = gSerialAssignList;
    }
    
}
