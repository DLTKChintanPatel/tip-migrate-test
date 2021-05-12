// LINT_TAG 628FAC8631894BAE1F1592D3E3A3AEC1C6A7CDFE1DCA41C38A62853C7CDBBD02
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Selva
 */
public class RskTypeListResponseDTO extends BaseDTO{
    List<RskType> rskTypeList;

    public List<RskType> getRskTypeList() {
        return rskTypeList;
    }

    public void setRskTypeList(List<RskType> rskTypeList) {
        this.rskTypeList = rskTypeList;
    }

    @Override
    public String toString() {
        return "RskTypeListResponseDTO{" + "rskTypeList=" + rskTypeList + '}';
    }
    
}
