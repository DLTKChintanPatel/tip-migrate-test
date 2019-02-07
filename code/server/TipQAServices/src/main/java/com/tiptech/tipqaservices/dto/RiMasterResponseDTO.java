// LINT_TAG DB6C513751328C0818AF4F386E7452614A54AE0880E4F18DF5FA0C115D2CCFC2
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
