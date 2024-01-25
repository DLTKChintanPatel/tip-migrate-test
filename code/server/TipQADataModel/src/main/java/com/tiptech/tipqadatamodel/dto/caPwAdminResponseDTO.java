// LINT_TAG 38441B91518713D14F7E05114CA4D30B5AFACC14D4F503C9657CDBA02B56EF21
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
