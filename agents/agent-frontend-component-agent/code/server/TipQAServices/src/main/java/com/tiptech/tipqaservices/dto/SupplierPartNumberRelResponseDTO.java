package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartNumberRelDTO;

import java.util.List;

public class SupplierPartNumberRelResponseDTO extends BaseDTO {
    List<SupplierPartNumberRelDTO> supplierPartNumberRelList;
    public List<SupplierPartNumberRelDTO> getSupplierPartNumberRelList() {
        return supplierPartNumberRelList;
    }

    public void setSupplierPartNumberRelList(List<SupplierPartNumberRelDTO> supplierPartNumberRelList) {
        this.supplierPartNumberRelList = supplierPartNumberRelList;
    }
}
