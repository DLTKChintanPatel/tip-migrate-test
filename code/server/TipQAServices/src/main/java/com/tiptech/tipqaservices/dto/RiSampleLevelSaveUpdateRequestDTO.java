// LINT_TAG 83CFC020678535DA576B695357C3B2B987A946061DEB722D829C40BCEB7FF3E4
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
