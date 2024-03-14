// LINT_TAG 7CC5F53755012854135B7C63FA1B6FAD335C3EC3E19D61F253A821467A616F67
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class RiMasterResponseDTO extends BaseDTO {

    private RiMaster riMaster;

    public RiMasterResponseDTO() {
    }

    public RiMaster getRiMaster() {
        return riMaster;
    }

    public void setRiMaster(RiMaster riMaster) {
        this.riMaster = riMaster;
    }

    @Override
    public String toString() {
        return "RiMasterResponseDTO{" + "riMaster=" + riMaster + '}';
    }
    

}
