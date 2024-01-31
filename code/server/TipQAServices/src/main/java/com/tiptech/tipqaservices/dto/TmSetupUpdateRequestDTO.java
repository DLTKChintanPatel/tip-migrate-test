/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TmSetup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class TmSetupUpdateRequestDTO extends BaseRequestDTO{
    private TmSetup tmSetupRecord;

    public TmSetup getTmSetupRecord() {
        return tmSetupRecord;
    }

    public void setTmSetupRecord(TmSetup tmSetupRecord) {
        this.tmSetupRecord = tmSetupRecord;
    }
    
}
