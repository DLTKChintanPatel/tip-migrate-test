// LINT_TAG FCA89F6671AD2860C1FA7A579DD43DB4E2F1656DD7FD3A0D589B02A8630F25C3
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
public class SnSetupRequestDTO extends BaseRequestDTO{
    private SnSetupDTO snSetup;

    public SnSetupDTO getSnSetup() {
        return snSetup;
    }

    public void setSnSetup(SnSetupDTO snSetup) {
        this.snSetup = snSetup;
    }
    
    
}
