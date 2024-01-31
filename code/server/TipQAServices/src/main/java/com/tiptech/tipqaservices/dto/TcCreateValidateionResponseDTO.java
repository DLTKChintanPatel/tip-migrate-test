/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Anand
 */
public class TcCreateValidateionResponseDTO extends BaseDTO{
    private boolean validated;
    private boolean askToContinue;

    public boolean isValidated() {
        return validated;
    }

    public void setValidated(boolean validated) {
        this.validated = validated;
    }

    public boolean isAskToContinue() {
        return askToContinue;
    }

    public void setAskToContinue(boolean askToContinue) {
        this.askToContinue = askToContinue;
    }

}
