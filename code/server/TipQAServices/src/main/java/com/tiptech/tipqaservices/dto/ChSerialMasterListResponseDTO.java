// LINT_TAG 854055F0682DF837D390B7BAD6284919BD519D4EDD185C5917C0847F460E572B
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
