// LINT_TAG B4677B874A8D83A158BB288A6C0131153DF0F50C0827A96F94884D52570B07B4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SnParamsHistListResponseDTO extends BaseDTO{
    private List<SnSetupDTO> snSetupList;

    public List<SnSetupDTO> getSnSetupList() {
        return snSetupList;
    }

    public void setSnSetupList(List<SnSetupDTO> snSetupList) {
        this.snSetupList = snSetupList;
    }
    
    
}
