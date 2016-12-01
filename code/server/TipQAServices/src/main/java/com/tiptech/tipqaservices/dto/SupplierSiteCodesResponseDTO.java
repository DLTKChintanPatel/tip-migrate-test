package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierSiteDTO;
import java.util.List;

public class SupplierSiteCodesResponseDTO extends BaseDTO{
    List<SupplierSiteDTO> supplierSites;

    public List<SupplierSiteDTO> getSupplierSites() {
        return supplierSites;
    }

    public void setSupplierSites(List<SupplierSiteDTO> supplierSites) {
        this.supplierSites = supplierSites;
    }
}
