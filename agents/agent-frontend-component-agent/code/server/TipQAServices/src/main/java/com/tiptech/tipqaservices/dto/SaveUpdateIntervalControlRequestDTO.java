// LINT_TAG D0984FA41C81FD6A068D65C1A51DCC9BCB4AAF413854150FDA44909FFEB27C17
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMasterIntControl;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class SaveUpdateIntervalControlRequestDTO extends BaseRequestDTO {

    private String partNumber;
    private List<GItemMasterIntControl> intervalControlList;

    public SaveUpdateIntervalControlRequestDTO() {
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public List<GItemMasterIntControl> getIntervalControlList() {
        return intervalControlList;
    }

    public void setIntervalControlList(List<GItemMasterIntControl> intervalControlList) {
        this.intervalControlList = intervalControlList;
    }
    
}
