// LINT_TAG 57D212DE42F1051EDAC14FF45C61EFB7ECA9FA74A01E8FFE997E2A192A578606
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GMotd;

/**
 *
 * @author mob
 */
public class SaveMotdDTO extends SuccessDTO {
    private GMotd motd;

    public GMotd getMotd() {
        return motd;
    }

    public void setMotd(GMotd motd) {
        this.motd = motd;
    }
    
}
