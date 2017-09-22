/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSetup;

/**
 *
 * @author Anand
 */
public class SiIdentificationResponseDTO extends BaseDTO{
    
    private GItemMaster siPartRecord;
    private RiRecord riRecord;
    private RiSetup riSetup;

    public GItemMaster getSiPartRecord() {
        return siPartRecord;
    }

    public void setSiPartRecord(GItemMaster siPartRecord) {
        this.siPartRecord = siPartRecord;
    }

    public RiSetup getRiSetup() {
        return riSetup;
    }

    public void setRiSetup(RiSetup riSetup) {
        this.riSetup = riSetup;
    }
    
    
    public RiRecord getRiRecord() {
        return riRecord;
    }

    public void setRiRecord(RiRecord riRecord) {
        this.riRecord = riRecord;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
}
