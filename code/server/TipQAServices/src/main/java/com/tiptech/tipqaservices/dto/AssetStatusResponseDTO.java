/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class AssetStatusResponseDTO extends BaseDTO {

    private List<GtStatus> gtAssetStatusQueryScreen;
    private GtStatus assetStatus;

    public GtStatus getAssetStatus() {
        return assetStatus;
    }

    public void setAssetStatus(GtStatus assetStatus) {
        this.assetStatus = assetStatus;
    }

    public List<GtStatus> getGtAssetStatusQueryScreen() {
        return gtAssetStatusQueryScreen;
    }

    public void setGtAssetStatusQueryScreen(List<GtStatus> gtAssetStatusQueryScreen) {
        this.gtAssetStatusQueryScreen = gtAssetStatusQueryScreen;
    }

}
