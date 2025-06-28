// LINT_TAG 65B854CD6B335CEBFE2814F0760585BD1A2C6E8B754820058CD0B8698B51D1D8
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
public class SupplierNCRecord {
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
       
    
    public SupplierNCRecord(Object[] queryResult) {
        if (!isNull(queryResult[0])) {
            long sn = ((BigDecimal)queryResult[0]).longValue();
            this.ncsn = sn;
        }
        this.ncNumber = (String)queryResult[1];
        this.ncStatus = (String)queryResult[2];
        this.typeSrClass = (String)queryResult[3];
        this.ncPn = (String)queryResult[4];
        //this.lotsRated = BigDecimal.valueOf((int)queryResult[5]);  //field is not being used
        this.ncQtyNc = (BigDecimal)queryResult[6];
        if(queryResult[7] instanceof BigDecimal) {  //BigDecimal for oracle and Integer for MSSQL
            this.piecesRated = (BigDecimal) queryResult[7];
        } else {
            this.piecesRated = BigDecimal.valueOf((int)queryResult[7]);
        }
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

    public String getTypeSrClass() {
        return typeSrClass;
    }

    public void setTypeSrClass(String typeSrClass) {
        this.typeSrClass = typeSrClass;
    }
        
}
