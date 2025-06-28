// LINT_TAG D7CD6DB9EE2EAA333B20278B89E8FF08D9905845FF5C30F0742A2DE43A099CAB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;

public class SpcSetupSaveRequestDTO extends BaseRequestDTO {
    
    private SpcSetupDTO spcSetup;

    public SpcSetupDTO getSpcSetup() {
        return spcSetup;
    }

    public void setSpcSetup(SpcSetupDTO spcSetup) {
        this.spcSetup = spcSetup;
    }
}
