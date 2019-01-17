// LINT_TAG ACA8B6DAF20017ACBCC5B9B03767499FF4FE93EB4099FE336C4AA19BF954B01C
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
