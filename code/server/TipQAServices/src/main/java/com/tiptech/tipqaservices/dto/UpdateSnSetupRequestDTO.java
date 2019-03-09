/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class UpdateSnSetupRequestDTO extends BaseRequestDTO{
    private SnSetup snSetupRecord;

    public SnSetup getSnSetupRecord() {
        return snSetupRecord;
    }

    public void setSnSetupRecord(SnSetup snSetupRecord) {
        this.snSetupRecord = snSetupRecord;
    }
    
    
}
