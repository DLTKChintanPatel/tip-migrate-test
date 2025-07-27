/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierListResultDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SupplierListResponseDTO extends BaseDTO {
    
    List<SupplierListResultDTO> supplierListResponseDTO;
    String businessUnit;
    String activateSupplierBySiteCode;
    private long totalCount;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getActivateSupplierBySiteCode() {
        return activateSupplierBySiteCode;
    }

    public void setActivateSupplierBySiteCode(String activateSupplierBySiteCode) {
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
    }

    public List<SupplierListResultDTO> getSupplierListResponseDTO() {
        return supplierListResponseDTO;
    }

    public void setSupplierListResponseDTO(List<SupplierListResultDTO> supplierListResponseDTO) {
        this.supplierListResponseDTO = supplierListResponseDTO;
    }

    public long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(long totalCount) {
        this.totalCount = totalCount;
    }
}
