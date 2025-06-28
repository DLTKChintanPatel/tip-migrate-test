// LINT_TAG 6B88D27F476CD2705EB689FC11EFA4917A2209014601E8760C2C297574A07FB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChSerialMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ChSerialMasterListResponseDTO extends BaseDTO{
    
    private List<ChSerialMaster> chSerialMasterList;
    private List<ChSerialMaster> chSerialMasterForUnassigned;

    public List<ChSerialMaster> getChSerialMasterList() {
        return chSerialMasterList;
    }

    public void setChSerialMasterList(List<ChSerialMaster> chSerialMasterList) {
        this.chSerialMasterList = chSerialMasterList;
    }

    public List<ChSerialMaster> getChSerialMasterForUnassigned() {
        return chSerialMasterForUnassigned;
    }

    public void setChSerialMasterForUnassigned(List<ChSerialMaster> chSerialMasterForUnassigned) {
        this.chSerialMasterForUnassigned = chSerialMasterForUnassigned;
    }
    
    
}
