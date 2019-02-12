// LINT_TAG 3E89F69015435E258ACC12763D1D8A1F7A75C1AB4976E113AB4483E9159EBF4E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierStatusDTO;
import java.util.List;


public class SupplierStatusListResponseDTO extends BaseDTO{
    
    private List<SupplierStatusDTO> supplierStatusList;

    public List<SupplierStatusDTO> getSupplierStatusList() {
        return supplierStatusList;
    }

    public void setSupplierStatusList(List<SupplierStatusDTO> supplierStatusList) {
        this.supplierStatusList = supplierStatusList;
    }

    @Override
    public String toString() {
        return "SupplierStatusListResponseDTO{" + "supplierStatusList=" + supplierStatusList + '}';
    }
    

}
