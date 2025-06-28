// LINT_TAG F0DAAE86F7E036768E5EF212832C8CDBF082B4553003908A1284F3E4B0622720
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcMachines;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SpcMachineUpdateRequestDTO extends BaseRequestDTO {
    private SpcMachines spcMachine;
    private boolean isNew;

    public SpcMachines getSpcMachine() {
        return spcMachine;
    }

    public void setSpcMachine(SpcMachines spcMachine) {
        this.spcMachine = spcMachine;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
