/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrSetupHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class DuplicateSrCategoryResponseDTO extends BaseDTO{
    
    private boolean isActiveCategoryExist;
    private boolean isInActiveCategoryExist;
    private SrSetupHist srCategory;
    private List<SrDelScale> srReceivingDelScale;
    private List<SrNcScale> ncScale;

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

    public SrSetupHist getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(SrSetupHist srCategory) {
        this.srCategory = srCategory;
    }

    public List<SrDelScale> getSrReceivingDelScale() {
        return srReceivingDelScale;
    }

    public void setSrReceivingDelScale(List<SrDelScale> srReceivingDelScale) {
        this.srReceivingDelScale = srReceivingDelScale;
    }

    public List<SrNcScale> getNcScale() {
        return ncScale;
    }

    public void setNcScale(List<SrNcScale> ncScale) {
        this.ncScale = ncScale;
    }
}
