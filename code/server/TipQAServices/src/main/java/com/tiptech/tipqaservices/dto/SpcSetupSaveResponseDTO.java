// LINT_TAG F577D4649C1B08D30285ADB19381E43973D5B3C54ACA41854D0CD575AC4D1458
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;

public class SpcSetupSaveResponseDTO extends BaseDTO {
    
    private SpcSetupDTO spcSetup;

    public SpcSetupDTO getSpcSetup() {
        return spcSetup;
    }

    public void setSpcSetup(SpcSetupDTO spcSetup) {
        this.spcSetup = spcSetup;
    }
}
