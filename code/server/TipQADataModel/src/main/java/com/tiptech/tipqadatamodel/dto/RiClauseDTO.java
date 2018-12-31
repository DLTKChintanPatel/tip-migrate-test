// LINT_TAG 800989BD9E7AB819645918FBF134BD491C7C8C0F6B0DDDE2E84079106B9DFD5C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class RiClauseDTO {

    private Long riReceiverClausePk;
    private Long risn;
    private String businessUnit;
    private String clauseCode;
    private String clauseDesc;
    private Long clauseMtsn;
    private Long attachmentGrp;
    private String origBusinessUnit;

    public RiClauseDTO() {
    }

    public Long getRiReceiverClausePk() {
        return riReceiverClausePk;
    }

    public void setRiReceiverClausePk(Long riReceiverClausePk) {
        this.riReceiverClausePk = riReceiverClausePk;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public Long getClauseMtsn() {
        return clauseMtsn;
    }

    public void setClauseMtsn(Long clauseMtsn) {
        this.clauseMtsn = clauseMtsn;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

}
