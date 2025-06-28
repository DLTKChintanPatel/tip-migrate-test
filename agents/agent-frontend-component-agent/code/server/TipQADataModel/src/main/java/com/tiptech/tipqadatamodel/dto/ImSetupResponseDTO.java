// LINT_TAG 30D74321E579D6EB8DD0E3B7EFBE2791FDDF2838A1CF0A1885FB63F0D84EE8CE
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
