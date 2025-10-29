// LINT_TAG 14F24DCC9F52657A90FB1BC9AE8D981F2F04E0268D55D82E47740A14A52DD635
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import static java.util.Objects.isNull;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author pkk
 */
public class PurchasingDetailClauseCreateRequestDTO extends BaseDTO {
    private String rStatus;
    private String businessUnit;
    private String masterBusinessUnit;
    private String loginId;
    private String clauseCode;        //  CLAUSE_CODE (1) VARCHAR2(20 CHAR)
    private long poLine;              //  PO_LINE (1) NUMBER(10)
    private String poNumber;          //  PO_NUMBER (1) VARCHAR2(20 CHAR)
    private long shipmentNum;
    // return RI_PO_LINE_ITEM_CLAUSE_PK (1) NUMBER(10)
    private long releaseNumber;

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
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

    public long getShipmentNum() {
        return shipmentNum;
    }

    public void setShipmentNum(long shipmentNum) {
        this.shipmentNum = shipmentNum;
    }
    public long getReleaseNumber() {
        return releaseNumber;
    }

    public void setReleaseNumber(long releaseNumber) {
        this.releaseNumber = releaseNumber;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (isNullorEmpty(this.getBusinessUnit())
                || isNullorEmpty(this.getPoNumber())
                || isNull(this.getPoLine())
                || isNullorEmpty(this.getClauseCode())
                || isNullorEmpty(this.getMasterBusinessUnit())
                || isNull(this.getShipmentNum())
                || isNull(this.getReleaseNumber())) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nPO Number : " + getPoNumber()
                    + ":\nPO Line : " + getPoLine()
                    + ":\nClause Code : " + getClauseCode()
                    + ":\nMaster Business Unit : " + getMasterBusinessUnit()
                    + ":\nShipment Number : " + getShipmentNum()
                    + "\nRelease Number : " +getReleaseNumber();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
