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
public class SupplierMasterAssocitedDocumentsForReportDTO {
     private BigDecimal dmsn;
     private String supplier;
     private String siteCode;
     private String businessUnit;
     private String whoModified;
     private long GDmVendorRelPk;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
     private Date dateModified;
     private String dmsnBusinessUnit;
     private String owner;
     private String document;
     private String dmStaus;
     private long revision;
     private String docTitle;
     
      public SupplierMasterAssocitedDocumentsForReportDTO() {
    }
      
     public SupplierMasterAssocitedDocumentsForReportDTO(Object[] element) {
        this.dmsn = (BigDecimal) element[0];
        this.supplier = (String) element[1];
        this.siteCode = (String) element[2];
        this.businessUnit = (String) element[3];
        this.whoModified = (String) element[4];
        this.dateModified = (element[5] != null) ? (Date) element[5] : null;
        this.dmsnBusinessUnit = (String) element[6];
        this.GDmVendorRelPk = element[7] != null ? ((Number)element[7]).longValue(): 0;
        this.revision =  element[8] != null ? ((Number)element[8]).longValue(): 0;
        this.dmStaus = (String) element[9];
        this.owner = (String) element[10];
        this.docTitle = (String) element[11];
        this.document = (String) element[11];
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

    public long getGDmVendorRelPk() {
        return GDmVendorRelPk;
    }

    public void setGDmVendorRelPk(long GDmVendorRelPk) {
        this.GDmVendorRelPk = GDmVendorRelPk;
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

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getDocument() {
        return document;
    }

    public void setDocument(String document) {
        this.document = document;
    }

    public String getDmStaus() {
        return dmStaus;
    }

    public void setDmStaus(String dmStaus) {
        this.dmStaus = dmStaus;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getDocTitle() {
        return docTitle;
    }

    public void setDocTitle(String docTitle) {
        this.docTitle = docTitle;
    }
}
