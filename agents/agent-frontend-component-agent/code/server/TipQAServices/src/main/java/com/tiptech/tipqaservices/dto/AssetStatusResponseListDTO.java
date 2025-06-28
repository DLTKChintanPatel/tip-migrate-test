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
public class AssetStatusResponseListDTO extends BaseDTO{
    private List<AssetStatusResponseDTO> gtAssetStatusQueryScreen;

    public List<AssetStatusResponseDTO> getGtAssetStatusQueryScreen() {
        return gtAssetStatusQueryScreen;
    }

    public void setGtAssetStatusQueryScreen(List<AssetStatusResponseDTO> gtAssetStatusQueryScreen) {
        this.gtAssetStatusQueryScreen = gtAssetStatusQueryScreen;
    }
    
    
}
