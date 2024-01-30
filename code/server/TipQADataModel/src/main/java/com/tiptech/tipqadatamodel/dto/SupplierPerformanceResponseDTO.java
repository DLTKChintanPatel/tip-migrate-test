/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SupplierRIDelivery;
import com.tiptech.tipqadatamodel.domain.SupplierRIQuality;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SupplierCaTransaction;
import com.tiptech.tipqadatamodel.domain.SupplierNCLineRecords;
import com.tiptech.tipqadatamodel.domain.SrVendorRateQic;
import com.tiptech.tipqadatamodel.domain.SupplierPODelivery;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import java.util.List;

/**
 *
 * @author mob
 */
public class SupplierPerformanceResponseDTO extends BaseDTO {
    private SpRatingResult spRatingResult;
    private List<SupplierRIDelivery> riDeliveries;
    private List<SupplierRIQuality> riQualities;
    private List<SupplierPODelivery> poDeliveries;
    private List<SupplierCaTransaction> caTransactions;
    private List<SupplierNCLineRecords> ncLineRecords;
    private List<SrVendorRateQic> supplierQualitativeRecords;
    
    /** @TODO probably we don't need this !!! */
    private List<SupplierRating> blendRates;


    public SpRatingResult getSpRatingResult() {
        return spRatingResult;
    }

    public void setSpRatingResult(SpRatingResult spRatingResult) {
        this.spRatingResult = spRatingResult;
    }

    public List<SupplierRIDelivery> getRiDeliveries() {
        return riDeliveries;
    }

    public void setRiDeliveries(List<SupplierRIDelivery> riDeliveries) {
        this.riDeliveries = riDeliveries;
    }

    public List<SupplierRIQuality> getRiQualities() {
        return riQualities;
    }

    public void setRiQualities(List<SupplierRIQuality> riQualities) {
        this.riQualities = riQualities;
    }

    public List<SupplierPODelivery> getPoDeliveries() {
        return poDeliveries;
    }

    public void setPoDeliveries(List<SupplierPODelivery> poDeliveries) {
        this.poDeliveries = poDeliveries;
    }

    public List<SupplierCaTransaction> getCaTransactions() {
        return caTransactions;
    }

    public void setCaTransactions(List<SupplierCaTransaction> caTransactions) {
        this.caTransactions = caTransactions;
    }

    public List<SupplierNCLineRecords> getNcLineRecords() {
        return ncLineRecords;
    }

    public void setNcLineRecords(List<SupplierNCLineRecords> ncLineRecords) {
        this.ncLineRecords = ncLineRecords;
    }

    public List<SrVendorRateQic> getSupplierQualitativeRecords() {
        return supplierQualitativeRecords;
}

    public void setSupplierQualitativeRecords(List<SrVendorRateQic> supplierQualitativeRecords) {
        this.supplierQualitativeRecords = supplierQualitativeRecords;
    }

    public List<SupplierRating> getBlendRates() {
        return blendRates;
    }

    public void setBlendRates(List<SupplierRating> blendRates) {
        this.blendRates = blendRates;
    }

    @Override
    public String toString() {
        return "SupplierPerformanceResponseDTO{" + "spRatingResult=" + spRatingResult + ", riDeliveries=" + riDeliveries + ", riQualities=" + riQualities + ", poDeliveries=" + poDeliveries + ", caTransactions=" + caTransactions + ", ncLineRecords=" + ncLineRecords + ", supplierQualitativeRecords=" + supplierQualitativeRecords + ", blendRates=" + blendRates + '}';
    }
    
    
}
