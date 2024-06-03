// LINT_TAG DCFB1E7C78B71D7A121BCA628A18461BEA47FC9188CFC4DB20B701A77130A179
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rs
 */
public class DmSupplierDTO extends GDmVendorRel {
    private String VName;
    private String VType;
    private String srCategory;


    public DmSupplierDTO() {
    }

    public DmSupplierDTO(GDmVendorRel temp) {
        this.setDmsn(temp.getDmsn());
        this.setSupplier(temp.getSupplier());
        this.setSiteCode(temp.getSiteCode());
        this.setBusinessUnit(temp.getBusinessUnit());
        this.setWhoModified(temp.getWhoModified());
        this.setDateModified(temp.getDateModified());
        this.setDmsnBusinessUnit(temp.getDmsnBusinessUnit());
        this.setGDmVendorRelPk(temp.getGDmVendorRelPk());
        this.setNotification(temp.getNotification());
    }
    
    public DmSupplierDTO(Object[] temp) {
        this.setDmsn(((BigDecimal)temp[0]).longValue());
        this.setSupplier((String) temp[1]);
        this.setSiteCode((String) temp[2]);
        this.setBusinessUnit((String) temp[3]);
        this.setWhoModified((String) temp[4]);
        this.setDateModified((Date) temp[5]);
        this.setDmsnBusinessUnit((String) temp[6]);
        this.setGDmVendorRelPk(((BigDecimal)temp[7]).longValue());
        this.setVName((String) temp[8]);
        this.setVType((String) temp[9]);
        this.setSrCategory((String) temp[10]);
        this.setNotification((String) temp[11]);
    }

    public String getVName() {
        return VName;
    }

    public void setVName(String VName) {
        this.VName = VName;
    }

    public String getVType() {
        return VType;
    }

    public void setVType(String VType) {
        this.VType = VType;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }


    @Override
    public String toString() {
        super.toString();
        return "DmSupplierDTO{" +
                "VName='" + VName + '\'' +
                ", VType='" + VType + '\'' +
                ", srCategory='" + srCategory + '\'' +
                '}';
    }
}
