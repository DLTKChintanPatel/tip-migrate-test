// LINT_TAG BD58323DB56E4BEA26D2B11A60F86C91A55A074C75B7C9D543FDCCD9007CF2A3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.dto.RequestDTO;

/**
 *
 * @author Paul
 */
public class RiMasterSaveRequestDTO extends RequestDTO {
    private RiMaster riMaster;
    
    public RiMasterSaveRequestDTO() {}

    public RiMaster getRiMaster() {
        return riMaster;
    }

    public void setRiMaster(RiMaster riMaster) {
        this.riMaster = riMaster;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(getRiMaster() == null) {
            message = addMessage(message, "\nRI Master : ");
            message.append(getRiMaster());
        }
        return message;
    }
            
            
}
