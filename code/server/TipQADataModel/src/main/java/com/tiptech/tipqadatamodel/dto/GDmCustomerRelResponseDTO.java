// LINT_TAG 4EAF142763BDC6A9AAB9E9F047110B132C42B5F427EFC1F411373CE63AC579A3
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
public class GDmCustomerRelResponseDTO {
    
    private BigDecimal GDmCustomerRelPk;
    private BigDecimal GCustomerPk;
    private BigDecimal dmDocumentPk;
    private BigDecimal siteId;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String customerNumber;
    private String customerName;
    private String institution;
    private String state;
    private String address1;
    private String address2;
    private String address3;
    private String address4;

    public GDmCustomerRelResponseDTO(Object[] element) {
        this.businessUnit = (String) element[0];
        this.dmDocumentPk = (BigDecimal) element[1];
        this.GCustomerPk = (BigDecimal) element[2];
        this.siteId = (BigDecimal) element[3];
        this.whoModified = (String) element[4];
        this.dateModified = (element[5] != null) ? (Date) element[5] : null;
        this.customerNumber = (String) element[6];
        this.customerName = (String) element[7];
        this.institution = (String) element[9];
        this.state = (String) element[10];
        this.address1 = (String) element[11];
        this.address2 = (String) element[12];
        this.address3 = (String) element[13];
        this.address4 = (String) element[14];
    }

    public BigDecimal getGDmCustomerRelPk() {
        return GDmCustomerRelPk;
    }

    public void setGDmCustomerRelPk(BigDecimal GDmCustomerRelPk) {
        this.GDmCustomerRelPk = GDmCustomerRelPk;
    }

    public BigDecimal getGCustomerPk() {
        return GCustomerPk;
    }

    public void setGCustomerPk(BigDecimal GCustomerPk) {
        this.GCustomerPk = GCustomerPk;
    }

    public BigDecimal getDmDocumentPk() {
        return dmDocumentPk;
    }

    public void setDmDocumentPk(BigDecimal dmDocumentPk) {
        this.dmDocumentPk = dmDocumentPk;
    }

    public BigDecimal getSiteId() {
        return siteId;
    }

    public void setSiteId(BigDecimal siteId) {
        this.siteId = siteId;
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

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getInstitution() {
        return institution;
    }

    public void setInstitution(String institution) {
        this.institution = institution;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getAddress1() {
        return address1;
    }

    public void setAddress1(String address1) {
        this.address1 = address1;
    }

    public String getAddress2() {
        return address2;
    }

    public void setAddress2(String address2) {
        this.address2 = address2;
    }

    public String getAddress3() {
        return address3;
    }

    public void setAddress3(String address3) {
        this.address3 = address3;
    }

    public String getAddress4() {
        return address4;
    }

    public void setAddress4(String address4) {
        this.address4 = address4;
    }
     
}
