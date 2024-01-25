// LINT_TAG 7085A73B7B3906CC45575C3FE97F4C49280F7E4C1113839004A7C476936C2C5B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BusinessUnitDTO;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class BusinessUnitListResponseDTO extends BaseDTO{
    private List<BusinessUnitDTO> businessUnitList;

    public List<BusinessUnitDTO> getBusinessUnitList() {
        return businessUnitList;
    }

    public void setBusinessUnitList(List<BusinessUnitDTO> businessUnitList) {
        this.businessUnitList = businessUnitList;
    }
    
}
