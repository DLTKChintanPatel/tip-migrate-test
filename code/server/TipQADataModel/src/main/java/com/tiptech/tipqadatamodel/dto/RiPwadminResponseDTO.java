// LINT_TAG 82B2094A511B203E3F47C174B8DB2753DF9D12AE3A12F5837557EFB4991E2750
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

    public void setRiPwadmin(RiPwadmin riPwadmin) {
        this.riPwadmin = riPwadmin;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
}
