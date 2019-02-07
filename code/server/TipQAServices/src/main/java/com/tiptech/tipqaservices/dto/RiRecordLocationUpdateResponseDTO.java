// LINT_TAG 50A08FADD121146C29594883FA9E383A8B0718144D04493DBD30D6B017C7D0EC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiMaintainLocByInspDTO;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class RiRecordLocationUpdateResponseDTO extends BaseRequestDTO {
    private RiMaintainLocByInspDTO riMaintainLocByInsp;

    public RiMaintainLocByInspDTO getRiMaintainLocByInsp() {
        return riMaintainLocByInsp;
    }

    public void setRiMaintainLocByInsp(RiMaintainLocByInspDTO riMaintainLocByInsp) {
        this.riMaintainLocByInsp = riMaintainLocByInsp;
    }

    @Override
    public String toString() {
        return "RiRecordLocationUpdateResponseDTO{" + "riMaintainLocByInsp=" + riMaintainLocByInsp + '}';
    }
    
}
