// LINT_TAG 2CD2CB1181D2A7AD3CFFA06C4DAB9BF450F1FD8930AE4DECE41512B9484AEE25
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import com.tiptech.tipqadatamodel.domain.AmPwadmin;


public class AmPwadminResponseDTO extends BaseDTO{
    
    private AmPwadmin amPwadmin;

    public AmPwadmin getAmPwadmin() {
        return amPwadmin;
    }

    public void setAmPwadmin(AmPwadmin amPwadmin) {
        this.amPwadmin = amPwadmin;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
