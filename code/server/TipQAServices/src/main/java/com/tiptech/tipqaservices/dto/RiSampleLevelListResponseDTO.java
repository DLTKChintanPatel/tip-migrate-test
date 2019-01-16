// LINT_TAG 55B77C4571B4A34D743C6735703321CF1F5F81AB1085A93E77B3D5591582D96C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiSampLevel;
import com.tiptech.tipqadatamodel.domain.RiSampLevelHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiSampleLevelListResponseDTO extends BaseDTO{
    private List<RiSampLevel> riSmapleLevelList;
    private List<RiSampLevelHist> riSampleLevelHistList;

    public List<RiSampLevel> getRiSmapleLevelList() {
        return riSmapleLevelList;
    }

    public void setRiSmapleLevelList(List<RiSampLevel> riSmapleLevelList) {
        this.riSmapleLevelList = riSmapleLevelList;
    }

    public List<RiSampLevelHist> getRiSampleLevelHistList() {
        return riSampleLevelHistList;
    }

    public void setRiSampleLevelHistList(List<RiSampLevelHist> riSampleLevelHistList) {
        this.riSampleLevelHistList = riSampleLevelHistList;
    }

    
}
