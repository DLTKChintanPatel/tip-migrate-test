// LINT_TAG 1AD6886ABA3D9E9B17E1C1458A3980496CE2A672A3E4E477C3132852A8FE5F6B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author Paul
 */
public class GetEventSegmentRelPartsResponseDTO extends BaseDTO {

    private List<GItemMaster> itemMasterList;

    public List<GItemMaster> getItemMasterList() {
        return itemMasterList;
    }

    public void setItemMasterList(List<GItemMaster> itemMasterList) {
        this.itemMasterList = itemMasterList;
    }
}
