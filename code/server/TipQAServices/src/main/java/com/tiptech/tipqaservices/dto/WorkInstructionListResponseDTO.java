/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class WorkInstructionListResponseDTO extends BaseDTO{
    private List<SnSpecInstructions> specInstructionList;

    public List<SnSpecInstructions> getSpecInstructionList() {
        return specInstructionList;
    }

    public void setSpecInstructionList(List<SnSpecInstructions> specInstructionList) {
        this.specInstructionList = specInstructionList;
    }
}
