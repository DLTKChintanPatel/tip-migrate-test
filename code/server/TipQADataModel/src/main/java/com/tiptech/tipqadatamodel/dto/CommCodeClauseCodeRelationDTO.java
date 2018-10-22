// LINT_TAG BBC1F0A4F5105BBF0F8387EE9BA543B4F839FCA719B7105B848E68E955BE25D0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class CommCodeClauseCodeRelationDTO {
    private String commRefNum;
    private String clauseCode;
    private String description;
    private String businessUnit;
    private String originatingBusinessUnit;
    private Long clauseMtsn;
    private long attachmentGrp;

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOriginatingBusinessUnit() {
        return originatingBusinessUnit;
    }

    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
        this.originatingBusinessUnit = originatingBusinessUnit;
    }
    
    public Long getClauseMtsn() {
        return this.clauseMtsn;
    }
    
    public void setClauseMtsn(Long clauseMtsn) {
        this.clauseMtsn = clauseMtsn;
    }
    
    public long getAttachmentGrp() {
        return this.attachmentGrp;
    }
    
    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }
}
