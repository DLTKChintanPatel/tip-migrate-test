/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrVendorType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SupplierTypeListingResponseDTO extends BaseDTO{
    private List<SrVendorType> srVendorTypeList;

    public List<SrVendorType> getSrVendorTypeList() {
        return srVendorTypeList;
    }

    public void setSrVendorTypeList(List<SrVendorType> srVendorTypeList) {
        this.srVendorTypeList = srVendorTypeList;
    }
    
}
