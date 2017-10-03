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
public class PurchasingDetailClauseListResponseDTO extends BaseDTO {
    private String clauseCode;
    private String clauseDesc;
    private long clauseMtsn;
    private long attachmentGrp;
    private String businessUnit;
    private long gClauseCodePk;
    
    public PurchasingDetailClauseListResponseDTO() {
        
    }
    
    public PurchasingDetailClauseListResponseDTO(Object[] queryResult) {
        this.clauseCode = (String)queryResult[0];
        if (!isNull(queryResult[1])) {
            this.clauseDesc = (String)queryResult[1];
        }
        if (!isNull(queryResult[2])) {
            this.clauseMtsn = ((BigDecimal)queryResult[2]).longValue();
        }
        if (!isNull(queryResult[3])) {
           this.attachmentGrp = ((BigDecimal)queryResult[3]).longValue();
        }
        this.businessUnit = (String)queryResult[4];
        this.gClauseCodePk = ((BigDecimal)queryResult[5]).longValue();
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getgClauseCodePk() {
        return gClauseCodePk;
    }

    public void setgClauseCodePk(long gClauseCodePk) {
        this.gClauseCodePk = gClauseCodePk;
    }
    
    
}
