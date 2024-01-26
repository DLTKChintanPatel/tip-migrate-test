// LINT_TAG C183D1EE68146E08E8BF72BE94CF6A38387689811E22774E61CA7A2B5D7F0B63
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmPfCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class AmPassFailCodeSaveResponseDTO extends BaseDTO {

    private AmPfCodes amPfCodesRec;
    private boolean success;

    public AmPassFailCodeSaveResponseDTO() {
    }

    public AmPfCodes getAmPfCodesRec() {
        return amPfCodesRec;
    }

    public void setAmPfCodesRec(AmPfCodes amPfCodesRec) {
        this.amPfCodesRec = amPfCodesRec;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

}
