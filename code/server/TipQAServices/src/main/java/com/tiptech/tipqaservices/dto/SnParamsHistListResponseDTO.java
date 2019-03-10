// LINT_TAG B3B171D54F462BDD982AC35AC4DCC72F4865292D3C2D64F1D744D0D368D1F2B2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SnParamsHistListResponseDTO extends BaseDTO{
    private List<SnSetup> snSetupList;

    public List<SnSetup> getSnSetupList() {
        return snSetupList;
    }

    public void setSnSetupList(List<SnSetup> snSetupList) {
        this.snSetupList = snSetupList;
    }
    
    
}
