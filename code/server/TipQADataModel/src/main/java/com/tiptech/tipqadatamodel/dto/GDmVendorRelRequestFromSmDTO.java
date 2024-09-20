package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDmVendorRel;

import java.util.List;

public class GDmVendorRelRequestFromSmDTO {

    private String supplier;
    private String siteCode;
    private List<GDmVendorRel> dmVendorRelList;
    private String businessUnit;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public List<GDmVendorRel> getDmVendorRelList() {
        return dmVendorRelList;
    }

    public void setDmVendorRelList(List<GDmVendorRel> dmVendorRelList) {
        this.dmVendorRelList = dmVendorRelList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
