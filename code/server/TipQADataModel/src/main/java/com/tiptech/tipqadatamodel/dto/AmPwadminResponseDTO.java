// LINT_TAG 1E9ED66DCBBE1691C206E335F209F98429E370ED4FE9DBBCFBEC0F161288E5CA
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
