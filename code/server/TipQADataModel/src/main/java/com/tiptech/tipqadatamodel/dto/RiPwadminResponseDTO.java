// LINT_TAG C8944C508C74EF3B5680E86028B2F5FA7023E38FC3A2CA8565A22536B6C35BA7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;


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
