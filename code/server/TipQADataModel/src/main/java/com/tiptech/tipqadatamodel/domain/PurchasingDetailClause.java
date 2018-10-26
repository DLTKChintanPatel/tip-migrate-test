// LINT_TAG EC74283098DCCDAF93E70BA6B158B457730DE62848FFCDB62798628995AD56A3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import static java.util.Objects.isNull;

/**
 *
 * @author mwi
 */
public class PurchasingDetailClause extends DomainBase {
    private String businessUnit;
    private String clauseCode;
    private String origBusinessUnit;
    private String clauseDesc;
    private long clauseMtsn;
    private long attachmentGrp;
    private long riPoLineItemClausePk;
    
    public PurchasingDetailClause(Object[] queryResult) {
        this.businessUnit = (String)queryResult[0];
        this.clauseCode = (String)queryResult[1];
        this.origBusinessUnit = (String)queryResult[2];
        this.clauseDesc = (String)queryResult[3];
        if (!isNull(queryResult[4])) {
            long mtsn = ((BigDecimal)queryResult[4]).longValue();
            this.clauseMtsn = mtsn;
        }
        if (!isNull(queryResult[5])) {
            long aGrp = ((BigDecimal)queryResult[5]).longValue();
            this.attachmentGrp = aGrp;
        }
        this.riPoLineItemClausePk = ((BigDecimal)queryResult[6]).longValue();
    }
    
    public PurchasingDetailClause(String businessUnit, String clauseCode, String origBusinessUnit, String clauseDesc, long clauseMtsn, long attachmentGrp, long riPoLineItemClausePk) {
        this.businessUnit = businessUnit;
        this.clauseCode = clauseCode;
        this.origBusinessUnit = origBusinessUnit;
        this.clauseDesc = clauseDesc;
        this.clauseMtsn = clauseMtsn;
        this.attachmentGrp = attachmentGrp;
        this.riPoLineItemClausePk = riPoLineItemClausePk;     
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
