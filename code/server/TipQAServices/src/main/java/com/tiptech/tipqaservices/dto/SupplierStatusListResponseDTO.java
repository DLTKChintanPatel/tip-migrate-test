/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrStatChange;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SupplierStatusListResponseDTO extends BaseDTO{
    
    private List<SrStatChange> supplierStatusList;

    public List<SrStatChange> getSupplierStatusList() {
        return supplierStatusList;
    }

    public void setSupplierStatusList(List<SrStatChange> supplierStatusList) {
        this.supplierStatusList = supplierStatusList;
    }

}
