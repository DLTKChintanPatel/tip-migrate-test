// LINT_TAG EEF76C974B1136BDD7D1F6831BACBC6834D90CC71E26B20B47E20F09A1700F99
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import static java.util.Objects.isNull;

/**
 *
 * @author mwi
 */
public class SupplierNCLineRecords {
    private long ncsn;
    private String ncNumber;
    private String ncStatus;
    private String typeSrClass;
    private String ncPn;
    private BigDecimal lotsRated;
    private BigDecimal ncQtyNc;
    private BigDecimal piecesRated;
    private BigDecimal ncLotQty;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ncDateDisp;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ncDateCLS;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ncDateAppr;
    private String ncSupplier;
    private String siteCode;
    private String ncType;
    private Long ncTypeRev;
    private String businessUnit;
    private String ncLetter;
    private Long lineNumber;
    private String causeCode;
    private String disposition;
    private BigDecimal lineQty;
    
    public SupplierNCLineRecords(){
        
    }    
    
    public SupplierNCLineRecords(Object[] queryResult) {
        if (!isNull(queryResult[0])) {
            long sn = ((BigDecimal)queryResult[0]).longValue();
            this.ncsn = sn;
        }
        this.ncNumber = (String)queryResult[1];
        this.ncStatus = (String)queryResult[2];
        this.typeSrClass = (String)queryResult[3];
        this.ncPn = (String)queryResult[4];
        this.lotsRated = (BigDecimal)queryResult[5];
        this.ncQtyNc = (BigDecimal)queryResult[6];
        this.piecesRated = (BigDecimal)queryResult[7];
        this.ncLotQty = (BigDecimal)queryResult[8];
        this.ncDateDisp = (Date)queryResult[9];
        this.ncDateCLS = (Date)queryResult[10];
        this.ncDateAppr = (Date)queryResult[11];
        this.ncSupplier = (String)queryResult[12];
        this.siteCode = (String)queryResult[13];
        this.ncType = (String)queryResult[14];
        if (!isNull(queryResult[15])) {
            long rev = ((BigDecimal)queryResult[15]).longValue();
            this.ncTypeRev = rev;
        }
        this.businessUnit = (String)queryResult[16];
        this.ncLetter = (String)queryResult[17];
        if (!isNull(queryResult[18])) {
            long ln = ((BigDecimal)queryResult[18]).longValue();
            this.lineNumber = ln;
        }
        this.causeCode = (String)queryResult[19];
        this.disposition = (String)queryResult[20];
        this.lineQty = (BigDecimal)queryResult[21];
    }
    
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public BigDecimal getLotsRated() {
        return lotsRated;
    }

    public void setLotsRated(BigDecimal lotsRated) {
        this.lotsRated = lotsRated;
    }

    public BigDecimal getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(BigDecimal ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public BigDecimal getPiecesRated() {
        return piecesRated;
    }

    public void setPiecesRated(BigDecimal piecesRated) {
        this.piecesRated = piecesRated;
    }

    public BigDecimal getNcLotQty() {
        return ncLotQty;
    }

    public void setNcLotQty(BigDecimal ncLotQty) {
        this.ncLotQty = ncLotQty;
    }

    public Date getNcDateDisp() {
        return ncDateDisp;
    }

    public void setNcDateDisp(Date ncDateDisp) {
        this.ncDateDisp = ncDateDisp;
    }

    public Date getNcDateCLS() {
        return ncDateCLS;
    }

    public void setNcDateCLS(Date ncDateCLS) {
        this.ncDateCLS = ncDateCLS;
    }

    public Date getNcDateAppr() {
        return ncDateAppr;
    }

    public void setNcDateAppr(Date ncDateAppr) {
        this.ncDateAppr = ncDateAppr;
    }

    public String getNcSupplier() {
        return ncSupplier;
    }

    public void setNcSupplier(String ncSupplier) {
        this.ncSupplier = ncSupplier;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public Long getNcTypeRev() {
        return ncTypeRev;
    }

    public void setNcTypeRev(Long ncTypeRev) {
        this.ncTypeRev = ncTypeRev;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public BigDecimal getLineQty() {
        return lineQty;
    }

    public void setLineQty(BigDecimal lineQty) {
        this.lineQty = lineQty;
    }

    public String getTypeSrClass() {
        return typeSrClass;
    }

    public void setTypeSrClass(String typeSrClass) {
        this.typeSrClass = typeSrClass;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    @Override
    public String toString() {
        return "SupplierNCLineRecords{" + "ncsn=" + ncsn + ", ncNumber=" + ncNumber + ", ncStatus=" + ncStatus + ", typeSrClass=" + typeSrClass + ", ncPn=" + ncPn + ", lotsRated=" + lotsRated + ", ncQtyNc=" + ncQtyNc + ", piecesRated=" + piecesRated + ", ncLotQty=" + ncLotQty + ", ncDateDisp=" + ncDateDisp + ", ncDateCLS=" + ncDateCLS + ", ncDateAppr=" + ncDateAppr + ", ncSupplier=" + ncSupplier + ", siteCode=" + siteCode + ", ncType=" + ncType + ", ncTypeRev=" + ncTypeRev + ", businessUnit=" + businessUnit + ", ncLetter=" + ncLetter + ", lineNumber=" + lineNumber + ", causeCode=" + causeCode + ", disposition=" + disposition + ", lineQty=" + lineQty + '}';
    }
    
    
        
}
