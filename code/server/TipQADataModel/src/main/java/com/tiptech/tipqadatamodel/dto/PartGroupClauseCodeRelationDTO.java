// LINT_TAG 6ED812326E0EDAEC3E17097EE353CA0406BE1C311FACA72FDA44524D4B907A49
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
public class PartGroupClauseCodeRelationDTO {
    private String partGroup;
    private String clauseCode;
    private String description;
    private String businessUnit;
    private String originatingBusinessUnit;
    private Long clauseMtsn;
    private long attachmentGrp;

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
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
