/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmPwadmin;

/**
 *
 * @author Anand
 */
public class dmPwAdminResponseDTO extends BaseDTO{
    
    private DmPwadmin dmPwadmin;

    public DmPwadmin getDmPwadmin() {
        return dmPwadmin;
    }

    public void setDmPwadmin(DmPwadmin dmPwadmin) {
        this.dmPwadmin = dmPwadmin;
    }
    
    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
