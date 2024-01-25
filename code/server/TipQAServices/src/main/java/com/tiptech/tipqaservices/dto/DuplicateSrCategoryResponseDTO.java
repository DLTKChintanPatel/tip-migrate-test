/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrPoScale;
import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.domain.SrSetupHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class DuplicateSrCategoryResponseDTO extends BaseDTO{
    
    private boolean isActiveCategoryExist;
    private boolean isInActiveCategoryExist;
    private SrSetupHist supplierCategory;
    private String srCategoryComment;
    private List<SrDelScale> deliveryScale;
    private List<SrNcScale> ncScale;
    private List<SrPoScale> srPoScale;
    private List<SrQicWeights> srQicWeights;
    private List<SrQICCodes> srQicCodes;
    private List<GDispositionCodeResponseDTO> dispositionCodes;

    public boolean isIsActiveCategoryExist() {
        return isActiveCategoryExist;
    }

    public void setIsActiveCategoryExist(boolean isActiveCategoryExist) {
        this.isActiveCategoryExist = isActiveCategoryExist;
    }

    public boolean isIsInActiveCategoryExist() {
        return isInActiveCategoryExist;
    }

    public void setIsInActiveCategoryExist(boolean isInActiveCategoryExist) {
        this.isInActiveCategoryExist = isInActiveCategoryExist;
    }

    public SrSetupHist getSupplierCategory() {
        return supplierCategory;
    }

    public void setSupplierCategory(SrSetupHist supplierCategory) {
        this.supplierCategory = supplierCategory;
    }

    public String getSrCategoryComment() {
        return srCategoryComment;
    }

    public void setSrCategoryComment(String srCategoryComment) {
        this.srCategoryComment = srCategoryComment;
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

    public List<GDispositionCodeResponseDTO> getDispositionCodes() {
        return dispositionCodes;
    }

    public void setDispositionCodes(List<GDispositionCodeResponseDTO> dispositionCodes) {
        this.dispositionCodes = dispositionCodes;
    }

    public List<SrQICCodes> getSrQicCodes() {
        return srQicCodes;
    }

    public void setSrQicCodes(List<SrQICCodes> srQicCodes) {
        this.srQicCodes = srQicCodes;
    }
}
