// LINT_TAG D13E7D07B88D91435ACB41A15F61649DB7ADAFC82D0646979F9A5DA140390D4F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;

/**
 *
 * @author Dhaivat
 */
public class UpdateSnSetupRequestDTO extends BaseRequestDTO{
    private SnSetupDTO snSetupRecord;

    public SnSetupDTO getSnSetupRecord() {
        return snSetupRecord;
    }

    public void setSnSetupRecord(SnSetupDTO snSetupRecord) {
        this.snSetupRecord = snSetupRecord;
    }
    
    
}
