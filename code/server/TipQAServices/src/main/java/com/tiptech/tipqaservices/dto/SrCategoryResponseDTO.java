/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrPoScale;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrSetupHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SrCategoryResponseDTO extends BaseDTO{
    
    SrSetup supplierCategory;
    String srCategoryComment;
    List<SrDelScale> deliveryScale;
    List<SrNcScale> ncScale;
    List<SrPoScale> srPoScale;
    List<SrQicWeights> srQicWeights;
    List<GDispositionCodeResponseDTO> dispositionCodes;
    List<SrSetupHist> supplierCategoryHist;
    
    public SrSetup getSupplierCategory() {
        return supplierCategory;
    }

    public void setSupplierCategory(SrSetup supplierCategory) {
        this.supplierCategory = supplierCategory;
    }

    public List<SrDelScale> getDeliveryScale() {
        return deliveryScale;
    }

    public void setDeliveryScale(List<SrDelScale> deliveryScale) {
        this.deliveryScale = deliveryScale;
    }

    public List<SrNcScale> getNcScale() {
        return ncScale;
    }

    public void setNcScale(List<SrNcScale> ncScale) {
        this.ncScale = ncScale;
    }

    public List<SrPoScale> getSrPoScale() {
        return srPoScale;
    }

    public void setSrPoScale(List<SrPoScale> srPoScale) {
        this.srPoScale = srPoScale;
    }

    public List<SrQicWeights> getSrQicWeights() {
        return srQicWeights;
    }

    public void setSrQicWeights(List<SrQicWeights> srQicWeights) {
        this.srQicWeights = srQicWeights;
    }
    
    public List<SrSetupHist> getSupplierCategoryHist() {
        return supplierCategoryHist;
    }

    public void setSupplierCategoryHist(List<SrSetupHist> supplierCategoryHist) {
        this.supplierCategoryHist = supplierCategoryHist;
    }

    public String getSrCategoryComment() {
        return srCategoryComment;
    }

    public void setSrCategoryComment(String srCategoryComment) {
        this.srCategoryComment = srCategoryComment;
    }

    public List<GDispositionCodeResponseDTO> getDispositionCodes() {
        return dispositionCodes;
    }

    public void setDispositionCodes(List<GDispositionCodeResponseDTO> dispositionCodes) {
        this.dispositionCodes = dispositionCodes;
    }
}
