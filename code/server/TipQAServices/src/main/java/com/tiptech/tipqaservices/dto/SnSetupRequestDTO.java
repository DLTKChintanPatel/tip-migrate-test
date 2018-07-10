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
public class SnSetupRequestDTO extends BaseRequestDTO{
    private SnSetup snSetup;

    public SnSetup getSnSetup() {
        return snSetup;
    }

    public void setSnSetup(SnSetup snSetup) {
        this.snSetup = snSetup;
    }
    
    
}
