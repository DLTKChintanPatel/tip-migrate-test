// LINT_TAG 340B47182C75A3DF1FA7CF98DCEA8A58F277A70EE79ADC651D3EA7391B1CA527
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
    private String uiConfigChanges;

    public SnSetupDTO getSnSetupRecord() {
        return snSetupRecord;
    }

    public void setSnSetupRecord(SnSetupDTO snSetupRecord) {
        this.snSetupRecord = snSetupRecord;
    }

    public String getUiConfigChanges() {
        return uiConfigChanges;
    }

    public void setUiConfigChanges(String uiConfigChanges) {
        this.uiConfigChanges = uiConfigChanges;
    }
}
