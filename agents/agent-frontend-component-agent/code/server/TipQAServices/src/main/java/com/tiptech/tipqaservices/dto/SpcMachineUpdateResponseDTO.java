// LINT_TAG 5D9947A067E5266321988644823D92702D40CB87317F408443CA975F60397184
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcMachines;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class SpcMachineUpdateResponseDTO extends BaseDTO {
    private SpcMachines spcMachine;

    public SpcMachines getSpcMachine() {
        return spcMachine;
    }

    public void setSpcMachine(SpcMachines spcMachine) {
        this.spcMachine = spcMachine;
    }
}
