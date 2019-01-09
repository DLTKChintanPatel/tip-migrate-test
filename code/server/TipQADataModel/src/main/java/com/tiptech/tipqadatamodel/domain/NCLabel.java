// LINT_TAG C7F54B5A714D81263D35AF7A206426F686253E65EC0A977F5639DA05F63D0596
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author CSD5595
 */
public class NCLabel {
        private String ncNumber;
        private String woNumber;
        private String ncQty;
        private String date;
        private String defectLocation;
        private String partNumber;
        private String revision;
        private String author;
        private String description;
        private String businessUnits;
        
    
    public NCLabel(){
        }

    public NCLabel(String ncNumber, String woNumber, String ncQty, String date,String defectLocation,String partNumber,String revision,String author,String description,String businessUnits){
    this.ncNumber = ncNumber;
    this.woNumber = woNumber;
    this.ncQty = ncQty;
    this.date = date;
    this.defectLocation = defectLocation;
    this.partNumber = partNumber;
    this.revision = revision;
    this.author = author;
    this.description = description;
    this.businessUnits = businessUnits;
    }

//    public NCLabel() {
//        throw new UnsupportedOperationException("Not supported yet."); //To change body of generated methods, choose Tools | Templates.
//    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getWoNumber() {
        return woNumber;
    }

    public void setWoNumber(String woNumber) {
        this.woNumber = woNumber;
    }

    public String getNcQty() {
        return ncQty;
    }

    public void setNcQty(String ncQty) {
        this.ncQty = ncQty;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

  
    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBusinessUnits() {
        return businessUnits;
    }

    public void setBusinessUnits(String businessUnits) {
        this.businessUnits = businessUnits;
    }
    
    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }
       
    
}
