// LINT_TAG 8375B7FB6123A5AB4091360C9726383ED8C975ADF16E982E552419CC1129A128
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class GetSampleMethodToSampleSizeListResponseDTO extends BaseDTO {
    
    private List<GAqlSampleDTO> aqlSampleList;

    public List<GAqlSampleDTO> getAqlSampleList() {
        return aqlSampleList;
    }

    public void setAqlSampleList(List<GAqlSampleDTO> aqlSampleList) {
        this.aqlSampleList = aqlSampleList;
    }
}
