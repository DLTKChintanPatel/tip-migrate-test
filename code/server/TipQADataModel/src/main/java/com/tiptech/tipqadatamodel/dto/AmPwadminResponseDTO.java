// LINT_TAG 21131AE96FB92CF2961A806DA33BBB3988EC7FE02DE5F0C85B2D1D02A1B07C41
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
