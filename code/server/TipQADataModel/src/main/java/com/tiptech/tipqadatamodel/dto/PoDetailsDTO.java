/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import static java.util.Objects.isNull;


public class PoDetailsDTO {
    
    private String poNumber;
    private Long lineNumber;
    private Long releaseNum;
    private String partNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRec;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOrgPromised;
    private BigDecimal lotQty;
    private BigDecimal daysEarly;
    private BigDecimal daysLate;
    private String businessUnit;

    public PoDetailsDTO() {
    }

    public PoDetailsDTO(Object[] queryResult) {
        this.poNumber = (String)queryResult[0];
        if (!isNull(queryResult[1])) {
            long rn = ((BigDecimal)queryResult[1]).longValue();
            this.lineNumber = rn;
        }
        if (!isNull(queryResult[2])) {
            long rn = ((BigDecimal)queryResult[2]).longValue();
            this.releaseNum = rn;
        }
        this.partNumber = (String)queryResult[3];
        this.dateRec = (Date)queryResult[4];
        this.businessUnit = (String)queryResult[5];
        this.dateOrgPromised = (Date)queryResult[6];
        this.lotQty = (BigDecimal)queryResult[7];
        this.daysEarly = (BigDecimal)queryResult[8];
        this.daysLate = (BigDecimal)queryResult[9];
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Date getDateRec() {
        return dateRec;
    }

    public void setDateRec(Date dateRec) {
        this.dateRec = dateRec;
    }

    public Date getDateOrgPromised() {
        return dateOrgPromised;
    }

    public void setDateOrgPromised(Date dateOrgPromised) {
        this.dateOrgPromised = dateOrgPromised;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    public BigDecimal getDaysEarly() {
        return daysEarly;
    }

    public void setDaysEarly(BigDecimal daysEarly) {
        this.daysEarly = daysEarly;
    }

    public BigDecimal getDaysLate() {
        return daysLate;
    }

    public void setDaysLate(BigDecimal daysLate) {
        this.daysLate = daysLate;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
