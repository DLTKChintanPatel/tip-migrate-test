/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author rjw
 */
public class AttachmentListResponseDTO extends BaseDTO {
    
     private long atSn;
     private long atRev;
     private String filename;
     private String storeFile;
     private String storeDoc;
     private long dmsn;
     private String proprietary;
     private String dmsnBusinessUnit;
     private String docRev;
     private String docViewed;

    public long getAtSn() {
        return atSn;
    }

    public void setAtSn(long atSn) {
        this.atSn = atSn;
    }

    public void setAtSn(BigDecimal atSn){
        this.atSn = atSn.longValue();
    }
    
    public long getAtRev() {
        return atRev;
    }

    public void setAtRev(long atRev) {
        this.atRev = atRev;
    }

    public void setAtRev(BigDecimal atRev){
        this.atRev = atRev.longValue();
    }
    
    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public String getStoreFile() {
        return storeFile;
    }

    public void setStoreFile(String storeFile) {
        this.storeFile = storeFile;
    }

    public String getStoreDoc() {
        return storeDoc;
    }

    public void setStoreDoc(String storeDoc) {
        this.storeDoc = storeDoc;
    }

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }

    public void setDmsn(BigDecimal dmsn){
        this.dmsn = dmsn.longValue();
    }
    
    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public String getDmsnBusinessUnit() {
        return dmsnBusinessUnit;
    }

    public void setDmsnBusinessUnit(String dmsnBusinessUnit) {
        this.dmsnBusinessUnit = dmsnBusinessUnit;
    }

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getDocViewed() {
        return docViewed;
    }

    public void setDocViewed(String docViewed) {
        this.docViewed = docViewed;
    }
    
}
