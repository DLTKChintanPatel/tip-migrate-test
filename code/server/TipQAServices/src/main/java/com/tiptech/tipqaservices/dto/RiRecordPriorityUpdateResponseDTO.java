// LINT_TAG 56F00D72A5FF0F7D92A1C5CACCA221154A87FB9FF6EC094C19D2764037E81EA9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiPriorityByInspDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class RiRecordPriorityUpdateResponseDTO extends BaseRequestDTO {
    private RiPriorityByInspDTO riPriorityByInsp;

    public RiPriorityByInspDTO getRiPriorityByInsp() {
        return riPriorityByInsp;
    }

    public void setRiPriorityByInsp(RiPriorityByInspDTO riPriorityByInsp) {
        this.riPriorityByInsp = riPriorityByInsp;
    }

    @Override
    public String toString() {
        return "RiRecordPriorityUpdateResponseDTO{" + "riPriorityByInsp=" + riPriorityByInsp + '}';
    }
    
}
