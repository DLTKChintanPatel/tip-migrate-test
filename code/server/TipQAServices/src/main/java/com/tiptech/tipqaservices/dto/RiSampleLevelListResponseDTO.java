// LINT_TAG 64ED328F29F0FED9D4EF09B3A50C1E2C6E0276DF9A6CE95BC29E8CED7AE3E83A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiSampLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiSampleLevelListResponseDTO extends BaseDTO{
    private List<RiSampLevel> riSmapleLevelList;

    public List<RiSampLevel> getRiSmapleLevelList() {
        return riSmapleLevelList;
    }

    public void setRiSmapleLevelList(List<RiSampLevel> riSmapleLevelList) {
        this.riSmapleLevelList = riSmapleLevelList;
    }
    
}
