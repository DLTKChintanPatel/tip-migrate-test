/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.PurchasingDetailClause;

/**
 *
 * @author pkk
 */
public class PurchasingDetailClauseCreateResponseDTO extends BaseDTO {
    
    private String businessUnit;
    private String clauseCode;
    private String origBusinessUnit;
    private String clauseDesc;
    private long clauseMtsn;
    private long attachmentGrp;
    private long riPoLineItemClausePk;   //  RI_PO_LINE_ITEM_CLAUSE_PK (1) NUMBER(10)

    public void loadResponse(PurchasingDetailClause detail) {
        this.businessUnit = detail.getBusinessUnit();
        this.clauseCode = detail.getClauseCode();
        this.origBusinessUnit = detail.getOrigBusinessUnit();
        this.clauseDesc = detail.getClauseDesc();
        this.clauseMtsn = detail.getClauseMtsn();
        this.attachmentGrp = detail.getAttachmentGrp();
        this.riPoLineItemClausePk = detail.getRiPoLineItemClausePk();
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

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getClauseDesc() {
        return clauseDesc;
    }

    public void setClauseDesc(String clauseDesc) {
        this.clauseDesc = clauseDesc;
    }

    public long getClauseMtsn() {
        return clauseMtsn;
    }

    public void setClauseMtsn(long clauseMtsn) {
        this.clauseMtsn = clauseMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }
    
    public long getRiPoLineItemClausePk() {
        return riPoLineItemClausePk;
    }
    
    public void setRiPoLineItemClausePk(long riPoLineItemClausePk) {
        this.riPoLineItemClausePk = riPoLineItemClausePk;
    }
}
