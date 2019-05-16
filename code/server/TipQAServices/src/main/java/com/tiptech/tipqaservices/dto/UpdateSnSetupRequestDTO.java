// LINT_TAG 1186880233B968B041F92B95DC3BFC7948715EEDE3212F706B9233ADE87A1A2F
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
