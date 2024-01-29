// LINT_TAG CEBA5DDB12ED1C1588C211DD51DD635A4EF566F491DAF34BAE076500C5B55E56
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author CSD5597
 */
public class GDmVendorRelationRequestDTO {

    private BigDecimal GDmVendorRelPk;
    private BigDecimal dmsn;
    private String supplier;
    private String siteCode;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String dmsnBusinessUnit;
    private String supplierName;
    private String srCategory;
    private String supplierType;

    public GDmVendorRelationRequestDTO(Object[] element) {
        this.GDmVendorRelPk = (BigDecimal) element[0];
        this.dmsn = (BigDecimal) element[1];
        this.supplier = (String) element[2];
        this.siteCode = (String) element[3];
        this.businessUnit = (String) element[4];
        this.whoModified = (String) element[5];
        this.dateModified = (element[6] != null) ? (Date) element[6] : null;
        this.dmsnBusinessUnit = (String) element[7];
        this.supplierName = (String) element[8];
        this.srCategory = (String) element[9];
        this.supplierType = (String) element[10];

    }

    public GDmVendorRelationRequestDTO(){};

    public BigDecimal getGDmVendorRelPk() {
        return GDmVendorRelPk;
    }

    public void setGDmVendorRelPk(BigDecimal GDmVendorRelPk) {
        this.GDmVendorRelPk = GDmVendorRelPk;
    }

    public BigDecimal getDmsn() {
        return dmsn;
    }

    public void setDmsn(BigDecimal dmsn) {
        this.dmsn = dmsn;
    }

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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getDmsnBusinessUnit() {
        return dmsnBusinessUnit;
    }

    public void setDmsnBusinessUnit(String dmsnBusinessUnit) {
        this.dmsnBusinessUnit = dmsnBusinessUnit;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public String getSupplierType() {
        return supplierType;
    }

    public void setSupplierType(String supplierType) {
        this.supplierType = supplierType;
    }

}
