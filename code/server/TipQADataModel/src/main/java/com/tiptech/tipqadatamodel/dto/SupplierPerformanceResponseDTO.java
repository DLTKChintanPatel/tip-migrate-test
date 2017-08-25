/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.dao.SupplierRIQualityResponseDTO;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import java.util.List;

/**
 *
 * @author mob
 */
public class SupplierPerformanceResponseDTO extends BaseDTO {
    private SpRatingResult spRatingResult;
    private List<SupplierRIDeliveryResponseDTO> riDeliveries;
    private List<SupplierRIQualityResponseDTO> riQualities;


    public SpRatingResult getSpRatingResult() {
        return spRatingResult;
    }

    public void setSpRatingResult(SpRatingResult spRatingResult) {
        this.spRatingResult = spRatingResult;
    }

    public List<SupplierRIDeliveryResponseDTO> getRiDeliveries() {
        return riDeliveries;
    }

    public void setRiDeliveries(List<SupplierRIDeliveryResponseDTO> riDeliveries) {
        this.riDeliveries = riDeliveries;
    }

    public List<SupplierRIQualityResponseDTO> getRiQualities() {
        return riQualities;
    }

    public void setRiQualities(List<SupplierRIQualityResponseDTO> riQualities) {
        this.riQualities = riQualities;
    }

}
