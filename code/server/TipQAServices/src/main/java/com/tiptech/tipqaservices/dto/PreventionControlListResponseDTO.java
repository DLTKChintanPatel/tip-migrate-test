// LINT_TAG A2FD3895582B22B95F197DF40613ADA709F782A9A6D86020130B1A09201E88B1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmePreventionControl;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class PreventionControlListResponseDTO extends BaseDTO{
    private List<FmePreventionControl> preventionControlList;

    public List<FmePreventionControl> getPreventionControlList() {
        return preventionControlList;
    }

    public void setPreventionControlList(List<FmePreventionControl> preventionControlList) {
        this.preventionControlList = preventionControlList;
    }
}
