// LINT_TAG 1DE9227CDD18F3FCB552498B50F381971C952D225A26BB94B2BAAE5C346B99AF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.domain.RiSampLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiSampleLevelSaveUpdateRequestDTO extends BaseDTO{
    private List<RiSampLevel> riSampleLevelList;
    private RiMaster riMaster;
    private boolean isCreatingRiMaster;
    private String businessUnit;

    public RiMaster getRiMaster() {
        return riMaster;
    }

    public void setRiMaster(RiMaster riMaster) {
        this.riMaster = riMaster;
    }

    public boolean isIsCreatingRiMaster() {
        return isCreatingRiMaster;
    }

    public void setIsCreatingRiMaster(boolean isCreatingRiMaster) {
        this.isCreatingRiMaster = isCreatingRiMaster;
    }
    
    

    public List<RiSampLevel> getRiSampleLevelList() {
        return riSampleLevelList;
    }

    public void setRiSampleLevelList(List<RiSampLevel> riSampleLevelList) {
        this.riSampleLevelList = riSampleLevelList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
