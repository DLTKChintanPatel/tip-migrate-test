// LINT_TAG CA62A992BEEE627DC161D9C48D35D897642876B967645DBDB89484309A98D53D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class AssetLimitationResponseListDTO extends BaseDTO {
    
    List<AssetLimitationResponseDTO> gtToolLimitationsList;

    public List<AssetLimitationResponseDTO> getGtToolLimitationsList() {
        return gtToolLimitationsList;
    }

    public void setGtToolLimitationsList(List<AssetLimitationResponseDTO> gtToolLimitationsList) {
        this.gtToolLimitationsList = gtToolLimitationsList;
    }

    @Override
    public String toString() {
        return "AssetLimitationResponseListDTO{" + "gtToolLimitationsList=" + gtToolLimitationsList + '}';
    }
    
    
    
    
}
