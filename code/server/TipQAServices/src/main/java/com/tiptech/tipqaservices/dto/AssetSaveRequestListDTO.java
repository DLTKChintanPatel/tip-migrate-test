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
 * @author mob
 */
public class AssetSaveRequestListDTO extends BaseDTO {
    
    private List<AssetSaveRequestDTO> saveRequests;

    public List<AssetSaveRequestDTO> getSaveRequests() {
        return saveRequests;
    }

    public void setSaveRequests(List<AssetSaveRequestDTO> saveRequests) {
        this.saveRequests = saveRequests;
    }

    @Override
    public String toString() {
        return "AssetSaveRequestListDTO{" + "saveRequests=" + saveRequests + '}';
    }
    
}
