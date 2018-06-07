/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SnUpperLevelDTO;
import java.util.List;


public class TcGetResponseDTO extends BaseDTO{
    
    private SnUpperLevelDTO snUpperLevel;
    private List<LowerLevelResponseDTO> lowerConfigurationList; 

    public SnUpperLevelDTO getSnUpperLevel() {
        return snUpperLevel;
    }

    public void setSnUpperLevel(SnUpperLevelDTO snUpperLevel) {
        this.snUpperLevel = snUpperLevel;
    }

    public List<LowerLevelResponseDTO> getLowerConfigurationList() {
        return lowerConfigurationList;
    }

    public void setLowerConfigurationList(List<LowerLevelResponseDTO> lowerConfigurationList) {
        this.lowerConfigurationList = lowerConfigurationList;
    }

}
