// LINT_TAG 8F28FF64FF3BFD712029F5F2C97E7BDE6D9674A2208A6037732F52334E23F80
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import com.tiptech.tipqadatamodel.domain.AmPwadmin;

/**
 *
 * @author arifin
 */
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
