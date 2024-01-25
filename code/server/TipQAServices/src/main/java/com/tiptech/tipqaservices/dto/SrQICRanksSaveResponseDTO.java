/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SrQICRanksSaveResponseDTO extends BaseDTO{
    private List<SrQicRanks> srQICRanksList;

    public List<SrQicRanks> getSrQICRanksList() {
        return srQICRanksList;
    }

    public void setSrQICRanksList(List<SrQicRanks> srQICRanksList) {
        this.srQICRanksList = srQICRanksList;
    }


    
    
}
