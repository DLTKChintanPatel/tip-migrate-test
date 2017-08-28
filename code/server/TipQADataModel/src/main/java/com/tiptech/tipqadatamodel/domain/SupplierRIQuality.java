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
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author mob
 */
public class SupplierRIQuality {
    
    final static Logger logger = LogManager.getLogger(SupplierRIQuality.class);
    
    private String businessUnit;
    private String receiverNum;
    private String supplier;
    private String siteCode;
    private String partNumber;
    private String poNumber;
    private Long lineNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRec;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompleted;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dueDate;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyRejected;
    private BigDecimal qtyScrap;
    private BigDecimal lotQty;
    private BigDecimal receiverOpportunityCount;
    private BigDecimal defectQty = BigDecimal.ZERO;

    
    public SupplierRIQuality(Object[] queryResult) {
        this.businessUnit = (String)queryResult[0];
        this.receiverNum = (String)queryResult[1];
        this.supplier = (String)queryResult[2];
        this.siteCode = (String)queryResult[3];
        this.partNumber = (String)queryResult[4];
        this.poNumber = (String)queryResult[5];
        if (!isNull(queryResult[6])) {
            long ln = ((BigDecimal)queryResult[6]).longValue();
            this.lineNumber = ln;
        }
        this.dateRec = (Date)queryResult[7];
        this.dateCompleted = (Date)queryResult[8];
        this.dueDate = (Date)queryResult[9];
        this.qtyAccepted = (BigDecimal)queryResult[10];
        this.qtyRejected = (BigDecimal)queryResult[11];
        this.qtyScrap = (BigDecimal)queryResult[12];
        this.lotQty = (BigDecimal)queryResult[13];
        this.receiverOpportunityCount = (BigDecimal)queryResult[14];
        this.defectQty = (BigDecimal)queryResult[15];
    }
    
    

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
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

    public Date getDateRec() {
        return dateRec;
    }

    public void setDateRec(Date dateRec) {
        this.dateRec = dateRec;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyRejected() {
        return qtyRejected;
    }

    public void setQtyRejected(BigDecimal qtyRejected) {
        this.qtyRejected = qtyRejected;
    }

    public BigDecimal getQtyScrap() {
        return qtyScrap;
    }

    public void setQtyScrap(BigDecimal qtyScrap) {
        this.qtyScrap = qtyScrap;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    public BigDecimal getReceiverOpportunityCount() {
        return receiverOpportunityCount;
    }

    public void setReceiverOpportunityCount(BigDecimal receiverOpportunityCount) {
        this.receiverOpportunityCount = receiverOpportunityCount;
    }

    public BigDecimal getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(BigDecimal defectQty) {
        this.defectQty = defectQty;
    }
    
    public BigDecimal getTotalOpportunityCount() {
        BigDecimal result = BigDecimal.ZERO;
        
        try {
            if ((!isNull(lotQty)) && (lotQty.compareTo(result) > 0) && (!isNull(receiverOpportunityCount))  && (receiverOpportunityCount.compareTo(result) > 0)) {
                result = lotQty.multiply(receiverOpportunityCount);
            }
        }    
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance Quality Total Opportunity Count");
        }

        return result;
    }

//    
//    /* formula: result = (DefectQty * 1 million) / (LotQty * OpportunityCount) */
//    public BigDecimal getDPMO() {
//        BigDecimal result = BigDecimal.ZERO;
//        
//        try {
//            if ((!isNull(defectQty)) && (defectQty.compareTo(result) > 0) && (lotQty.compareTo(result) > 0) && (receiverOpportunityCount.compareTo(result) > 0)) {
//                result = (defectQty.multiply(BigDecimal.valueOf(1e6))).divide(lotQty.multiply(receiverOpportunityCount), 2, BigDecimal.ROUND_HALF_UP);
//            }
//        }    
//        catch (ArithmeticException e) {
//            e.printStackTrace();
//            logger.error("Error on calculating Supplier Performance Quality DPMO");
//        }
//
//        return result;
//    }
//
//    /* formula: result = (DefectQty / (LotQty * OpportunityCount)) * 100 */
//    public BigDecimal getDPMOPercent() {
//        BigDecimal result = BigDecimal.ZERO;
//        
//        try {
//            if ((!isNull(defectQty)) && (defectQty.compareTo(result) > 0) && (lotQty.compareTo(result) > 0) && (receiverOpportunityCount.compareTo(result) > 0)) {
//                result = (defectQty.divide(lotQty.multiply(receiverOpportunityCount)), 2, BigDecimal.ROUND_HALF_UP).multiply(BigDecimal.valueOf(100L));
//            }
//        }
//        catch (ArithmeticException e) {
//            e.printStackTrace();
//            logger.error("Error on calculating Supplier Performance Quality DPMOPercent");
//        }
//        
//        return result;
//    }
//    
//    /* formula: result = 100 - DPMOPercent */
//    public BigDecimal getDPMOYield() {
//        BigDecimal result = BigDecimal.ZERO;
//        
//        try {
//            result = (new BigDecimal(100L)).subtract(getDPMOPercent());
//        }
//        catch (ArithmeticException e) {
//            e.printStackTrace();
//            logger.error("Error on calculating Supplier Performance Quality DPMOYield");
//        }
//       
//        return result;
//    }
    
}
