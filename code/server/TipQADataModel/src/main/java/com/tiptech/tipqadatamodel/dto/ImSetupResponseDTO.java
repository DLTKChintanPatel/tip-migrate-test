// LINT_TAG F4D413F14B19F44C55F4D2F9A44FF430983E416FB676353EF607DCD1B764C87A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ImSetup;

/**
 *
 * @author rafiul
 */
public class ImSetupResponseDTO extends BaseDTO{
    private ImSetup imSetup;

    public ImSetupResponseDTO() {
    }
    
    public ImSetupResponseDTO(ImSetup imSetup) {
        this.imSetup = imSetup;
    }

    public ImSetup getImSetup() {
        return imSetup;
    }

    public void setImSetup(ImSetup imSetup) {
        this.imSetup = imSetup;
    }
}
