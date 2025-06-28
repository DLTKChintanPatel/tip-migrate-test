// LINT_TAG 396E94125498B3614CE6A8E06E8FBE3FC3866A581BC37BCE752FAE12BE018B5E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SupplierStatusCodesListResponseDTO extends BaseDTO{
    List<SrValidStatus> supplierStatusCodes;

    public List<SrValidStatus> getSupplierStatusCodes() {
        return supplierStatusCodes;
    }

    public void setSupplierStatusCodes(List<SrValidStatus> supplierStatusCodes) {
        this.supplierStatusCodes = supplierStatusCodes;
    }

    @Override
    public String toString() {
        return "SupplierStatusCodesListResponseDTO{" + "supplierStatusCodes=" + supplierStatusCodes + '}';
    }
    
    
}
