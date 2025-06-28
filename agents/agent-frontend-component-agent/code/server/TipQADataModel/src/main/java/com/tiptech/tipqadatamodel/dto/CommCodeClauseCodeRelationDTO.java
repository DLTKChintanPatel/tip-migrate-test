// LINT_TAG 1D7D564F3A1F6D7ECF18097950E484F4C31FD3D3D83BB8CC87A6F5F612D82105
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
    private String clauseDesc;
    private String businessUnit;
    private String origBusinessUnit;
    private Long clauseMtsn;
    private long attachmentGrp;
    private long GCommCodeToClauseRelPk;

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

    public String getClauseDesc() {
        return clauseDesc;
    }

    public void setClauseDesc(String clauseDesc) {
        this.clauseDesc = clauseDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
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

    public long getGCommCodeToClauseRelPk() {
        return GCommCodeToClauseRelPk;
    }

    public void setGCommCodeToClauseRelPk(long GCommCodeToClauseRelPk) {
        this.GCommCodeToClauseRelPk = GCommCodeToClauseRelPk;
    }
}
