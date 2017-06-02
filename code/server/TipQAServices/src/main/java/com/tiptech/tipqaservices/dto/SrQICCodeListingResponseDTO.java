/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SrQICCodeListingResponseDTO extends BaseDTO{
    private List<SrQICCodes> srQICCodeList;

    public List<SrQICCodes> getSrQICCodeList() {
        return srQICCodeList;
    }

    public void setSrQICCodeList(List<SrQICCodes> srQICCodeList) {
        this.srQICCodeList = srQICCodeList;
    }
    
    
}
