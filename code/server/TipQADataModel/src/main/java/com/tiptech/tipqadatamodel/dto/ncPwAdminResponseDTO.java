// LINT_TAG B7F3FB43435D7BA6EEE795E77DE37C7B07F72F5ECF58221AD30134ECA882DA39
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcPwadmin;

/**
 *
 * @author rs
 */
public class ncPwAdminResponseDTO extends BaseDTO{
    private NcPwadmin ncPwAdmin;

    public NcPwadmin getNcPwAdmin() {
        return ncPwAdmin;
    }

    public void setNcPwAdmin(NcPwadmin ncPwAdmin) {
        this.ncPwAdmin = ncPwAdmin;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    @Override
    public String toString() {
        return "ncPwAdminResponseDTO{" + "ncPwAdmin=" + ncPwAdmin + '}';
    }
    
    
    
}
