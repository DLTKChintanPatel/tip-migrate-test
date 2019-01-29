// LINT_TAG 6673BC92F922D93549FDEF2FCEAF11DE4E0AA5A66EFF57FD6C4A36150846949C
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
