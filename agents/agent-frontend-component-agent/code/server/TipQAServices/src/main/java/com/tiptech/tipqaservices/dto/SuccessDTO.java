/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author pkk
 */
public class SuccessDTO extends BaseDTO {

    private boolean success;

    public SuccessDTO () {
    }

    public SuccessDTO ( boolean success ) {
        this.success = success;
    }

    public boolean isSuccess () {
        return success;
    }

    public void setSuccess ( boolean success ) {
        this.success = success;
    }

}
