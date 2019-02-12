// LINT_TAG E041412F3026EC48A6208E589107FB624F2AF72E36A6839F49193703FE16FC34
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiMaintainLocByInspDTO;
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
