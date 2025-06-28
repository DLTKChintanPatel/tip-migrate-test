// LINT_TAG ECB5B34E80116656E28A93A6988AA71111FA1B9FC5CE8C6A0D9359103795EA4F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMasterIntControl;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author Paul
 */
public class GetIntervalControlResponseDTO extends BaseDTO {

    private List<GItemMasterIntControl> intervalControlList;

    public GetIntervalControlResponseDTO() {
    }

    public List<GItemMasterIntControl> getIntervalControlList() {
        return intervalControlList;
    }

    public void setIntervalControlList(List<GItemMasterIntControl> intervalControlList) {
        this.intervalControlList = intervalControlList;
    }
}
