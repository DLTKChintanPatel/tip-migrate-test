// LINT_TAG 33E911D839F271FF960730E58015889EA863AC7B4A5395AD81626C0092DA621A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GMotdLastRead;

/**
 *
 * @author mob
 */
public class SaveMotdLastReadDTO extends SuccessDTO {
    private GMotdLastRead motdLastRead;

    public GMotdLastRead getMotdLastRead() {
        return motdLastRead;
    }

    public void setMotdLastRead(GMotdLastRead motdLastRead) {
        this.motdLastRead = motdLastRead;
    }
    
}
