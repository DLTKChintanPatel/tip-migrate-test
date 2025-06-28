/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author rs
 */
public class DeleteSpecificInstructionRequestDTO extends BaseRequestDTO{
    private SnSpecInstructions specInstructions;

    public SnSpecInstructions getSpecInstructions() {
        return specInstructions;
    }

    public void setSpecInstructions(SnSpecInstructions specInstructions) {
        this.specInstructions = specInstructions;
    }
}
