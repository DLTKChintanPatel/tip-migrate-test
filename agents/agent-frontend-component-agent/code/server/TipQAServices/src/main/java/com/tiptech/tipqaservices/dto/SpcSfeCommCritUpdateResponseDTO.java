// LINT_TAG 549F5109D8A2889BCE93092ABFE3D0E0B1F78638C17B58E35D1B36202941854E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SpcSfeCommCritUpdateResponseDTO extends BaseDTO {
    Long critSn;

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }    
}
