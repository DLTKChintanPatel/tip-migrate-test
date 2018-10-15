// LINT_TAG F63877C7BBC70CDD0B2572D672EEC782C00F01F6127132B26F8B38B5DBABAB73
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
