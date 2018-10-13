// LINT_TAG 8D6F7238E7CF487DDAF1C44AF35896E63F4820E3B6810C8C2B0764C7F8F70D35
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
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
