/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author CSD5597
 */
public class SupplierMasterAssocitedDocumentsForReportDTO {
     private BigDecimal dmsn;
     private String owner;
     private String document;
     private String dmStaus;
     private String revision;
     
      public SupplierMasterAssocitedDocumentsForReportDTO() {
    }
      
     public SupplierMasterAssocitedDocumentsForReportDTO(Object[] element) {
        this.dmsn = (BigDecimal) element[0];
        this.owner = (String) element[1];
        this.document = (String) element[2];
        this.dmStaus = (String) element[3];
        this.revision = (String) element[4];
        this.document = (String) element[11];
    }

    public BigDecimal getDmsn() {
        return dmsn;
    }

    public void setDmsn(BigDecimal dmsn) {
        this.dmsn = dmsn;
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

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }
     
}
