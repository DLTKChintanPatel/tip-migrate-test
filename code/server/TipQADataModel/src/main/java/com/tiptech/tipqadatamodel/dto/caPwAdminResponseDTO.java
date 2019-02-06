/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaPwadmin;

/**
 *
 * @author rs
 */
public class caPwAdminResponseDTO extends BaseDTO{
    private CaPwadmin caPwadmin;

    public CaPwadmin getCaPwadmin() {
        return caPwadmin;
    }

    public void setCaPwadmin(CaPwadmin caPwadmin) {
        this.caPwadmin = caPwadmin;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    @Override
    public String toString() {
        return "caPwAdminResponseDTO{" + "caPwadmin=" + caPwadmin + '}';
    }
   
    
    
}
