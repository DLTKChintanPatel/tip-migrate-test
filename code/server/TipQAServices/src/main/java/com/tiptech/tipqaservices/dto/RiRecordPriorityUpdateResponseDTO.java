// LINT_TAG 718EE06BB341F96E5C3A1C1DCE88DE0BCC0B91F71A6DCD94FE6199616C2BC0FC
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
