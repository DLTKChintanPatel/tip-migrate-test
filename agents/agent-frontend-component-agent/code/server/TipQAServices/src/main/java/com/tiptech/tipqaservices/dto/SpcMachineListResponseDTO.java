// LINT_TAG 968B2F1B4787E10B6CD9AF25263255B3DAC6BF302AC2911250FFFE7418B13E1C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcMachines;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SpcMachineListResponseDTO extends BaseDTO{
    private List<SpcMachines> spcMachineList;

    public List<SpcMachines> getSpcMachineList() {
        return spcMachineList;
    }

    public void setSpcMachineList(List<SpcMachines> spcMachineList) {
        this.spcMachineList = spcMachineList;
    }
}
