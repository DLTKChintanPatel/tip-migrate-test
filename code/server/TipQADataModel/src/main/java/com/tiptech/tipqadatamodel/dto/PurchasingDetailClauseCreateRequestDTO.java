/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author pkk
 */
public class PurchasingDetailClauseCreateRequestDTO extends BaseDTO {
    private String businessUnit;      //  BUSINESS_UNIT (1) VARCHAR2(3 CHAR)
    private String clauseCode;        //  CLAUSE_CODE (1) VARCHAR2(20 CHAR)
    private String origBusinessUnit;  //  ORIG_BUSINESS_UNIT (1) VARCHAR2(3 CHAR)
    private long poLine;              //  PO_LINE (1) NUMBER(10)
    private String poNumber;          //  PO_NUMBER (1) VARCHAR2(20 CHAR)
    
    // return RI_PO_LINE_ITEM_CLAUSE_PK (1) NUMBER(10)
    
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

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }
    
    
}
