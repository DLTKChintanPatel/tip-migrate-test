// LINT_TAG 4E6C578627CC49ED7C010996E8F3021D28E318BB4E45ECB85C53C55EE982364B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import static java.util.Objects.isNull;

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
    private long shipmentNumber;

    public PurchasingDetailClauseCreateResponseDTO() {
        super();
    }
    
    public PurchasingDetailClauseCreateResponseDTO(Object[] queryResult) {
        this.businessUnit = (String)queryResult[0];
        this.clauseCode = (String)queryResult[1];
        this.origBusinessUnit = (String)queryResult[2];
        this.clauseDesc = (String)queryResult[3];
        if (!isNull(queryResult[4])) {
            this.clauseMtsn = ((BigDecimal)queryResult[4]).longValue();
        }
        if (!isNull(queryResult[5])) {
            this.attachmentGrp = ((BigDecimal)queryResult[5]).longValue();
        }
        if (!isNull(queryResult[6])) {
            this.riPoLineItemClausePk = ((BigDecimal)queryResult[6]).longValue();
        }
        this.shipmentNumber = ((BigDecimal)queryResult[7]).longValue();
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
        
}
