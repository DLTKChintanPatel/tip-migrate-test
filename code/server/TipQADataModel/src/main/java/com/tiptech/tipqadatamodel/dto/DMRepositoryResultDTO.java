// LINT_TAG 7B88C18E828302B9DF5BD3BB468D5E2EACD262A2A0EB0DFBB8299EECCB5FE01C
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
import java.util.Date;

/**
 *
 * @author jmc
 */
public class DMRepositoryResultDTO {
    
     private long dmRepositoryPk;
     private long dmrsn;
     private String filename;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date dateModified;
     private String checksum;
     private byte [] document;
     private String businessUnit;
     private String documentStoredAs;
     private String message;

    public DMRepositoryResultDTO() {
    }

    public long getDmRepositoryPk() {
        return dmRepositoryPk;
    }

    public void setDmRepositoryPk(long dmRepositoryPk) {
        this.dmRepositoryPk = dmRepositoryPk;
    }

    public long getDmrsn() {
        return dmrsn;
    }

    public void setDmrsn(long dmrsn) {
        this.dmrsn = dmrsn;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getChecksum() {
        return checksum;
    }

    public void setChecksum(String checksum) {
        this.checksum = checksum;
    }

    public byte [] getDocument() {
        return document;
    }

    public void setDocument(byte [] document) {
        this.document = document;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDocumentStoredAs() {
        return documentStoredAs;
    }

    public void setDocumentStoredAs(String documentStoredAs) {
        this.documentStoredAs = documentStoredAs;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
     
     
     
}
