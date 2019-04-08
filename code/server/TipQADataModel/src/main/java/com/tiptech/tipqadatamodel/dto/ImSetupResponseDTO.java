// LINT_TAG FF53EE25758C5711031C6FE7EDCF493DBAA21E0577D30C548D9B230D9CC9C314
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
