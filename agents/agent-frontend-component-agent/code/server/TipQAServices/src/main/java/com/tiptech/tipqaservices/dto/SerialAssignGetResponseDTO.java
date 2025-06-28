/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class SerialAssignGetResponseDTO extends BaseDTO {

    private GSerialAssign serialAssign;

    public SerialAssignGetResponseDTO () {
    }

    public GSerialAssign getSerialAssign () {
        return serialAssign;
    }

    public void setSerialAssign ( GSerialAssign serialAssign ) {
        this.serialAssign = serialAssign;
    }

}
