/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import java.util.List;

/**
 *
 * @author CSD5597
 */
public class GDmVendorRelRequestDTO {
    
    private long dmsn;
    private String businessUnit;
    private List<GDmVendorRel> dmVendorRelList;

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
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
