// LINT_TAG DE94DEDEBD1469550C249A446E2298B3222AEE194E36EE0F203056EBBCDA8749
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;

/**
 *
 * @author Paul
 */
public class SnSetupResponseDTO extends BaseDTO {

    private SnSetupDTO snSetup;

    public SnSetupResponseDTO() {
    }

    public SnSetupDTO getSnSetup() {
        return snSetup;
    }

    public void setSnSetup(SnSetupDTO snSetup) {
        this.snSetup = snSetup;
    }

}
