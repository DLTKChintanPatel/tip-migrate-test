// LINT_TAG 5F6F1B29AD45E533AA77A990652F376C10A830321CD8A3C4AF1D84433434199A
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
