// LINT_TAG 4686B8E4BEE1A75EE77A0E4979EB8356E9F18E4AB9B26116AD01F5DB1718614A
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
    private long shipmentNumber;
    private long releaseNumber;
    private long poLine;
    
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
        this.shipmentNumber = ((BigDecimal)queryResult[7]).longValue();
        this.poLine = ((BigDecimal)queryResult[8]).longValue();
        this.releaseNumber = ((BigDecimal)queryResult[9]).longValue();
    }
    
    public PurchasingDetailClause(String businessUnit, String clauseCode, String origBusinessUnit, String clauseDesc, long clauseMtsn, long attachmentGrp, long riPoLineItemClausePk, long shipmentNumber) {
        this.businessUnit = businessUnit;
        this.clauseCode = clauseCode;
        this.origBusinessUnit = origBusinessUnit;
        this.clauseDesc = clauseDesc;
        this.clauseMtsn = clauseMtsn;
        this.attachmentGrp = attachmentGrp;
        this.riPoLineItemClausePk = riPoLineItemClausePk;     
        this.shipmentNumber = shipmentNumber;     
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

    public long getShipmentNumber() {
        return shipmentNumber;
    }

    public void setShipmentNumber(long shipmentNumber) {
        this.shipmentNumber = shipmentNumber;
    }

    public long getReleaseNumber() {
        return releaseNumber;
    }

    public void setReleaseNumber(long releaseNumber) {
        this.releaseNumber = releaseNumber;
    }

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }
}
