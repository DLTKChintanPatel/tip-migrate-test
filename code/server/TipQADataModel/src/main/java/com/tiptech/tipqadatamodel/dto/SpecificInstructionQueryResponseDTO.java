/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import java.util.List;


public class SpecificInstructionQueryResponseDTO extends BaseDTO {
    private List<SnSpecInstructions> specificInstructionList;

    public void setSpecificInstructionList(List<SnSpecInstructions> specificInstructionList) {
        this.specificInstructionList = specificInstructionList;
    }

    public List<SnSpecInstructions> getSpecificInstructionList() {
        return specificInstructionList;
    }
}
