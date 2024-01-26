// LINT_TAG C158C15D8B6D7F17E2B67D67B6E4CFFA9D7589CFEC6BBF8A84FD632994C16196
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
