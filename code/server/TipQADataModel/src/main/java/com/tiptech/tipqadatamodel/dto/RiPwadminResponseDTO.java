// LINT_TAG 6AE41296E16111B326162A013E97C42DE849238F9881D22C158D8A2E5A739857
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;

/**
 *
 * @author arifin
 */
public class RiPwadminResponseDTO extends BaseDTO{
    
    private RiPwadmin riPwadmin;

    public RiPwadmin getRiPwadmin() {
        return riPwadmin;
    }

    public void setRiPwadmin(RiPwadmin ncPwAdmin) {
        this.riPwadmin = ncPwAdmin;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
}
