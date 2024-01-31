// LINT_TAG B9C683051F27D39E95C7B5CB87DA29A50AC6529CF07AD177212228EB3795C7C0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;

/**
 *
 * @author Paul
 */
public class SnSetupResponseDTO extends BaseDTO {

    private SnSetupDTO snSetup;

    public SnSetupResponseDTO() {
    }

    public SnSetupDTO getSnSetup() {
        return snSetup;
    }

    public void setSnSetup(SnSetupDTO snSetup) {
        this.snSetup = snSetup;
    }

}
