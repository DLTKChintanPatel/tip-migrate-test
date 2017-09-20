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
public class SupplierPORecord extends SupplierDelivery {
    
    final static Logger logger = LogManager.getLogger(SupplierPORecord.class);
    
    private String poLineStatus;
    private Long releaseNum;
    private Long shipmentNum;
    private BigDecimal shipmentQty;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateMrpPromised;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date processDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private String poPeriod;
    private Date poDueDate;
    private BigDecimal qtyOutstanding;
    
    
    public SupplierPORecord(Object[] queryResult) {
        super(queryResult);
        this.poLineStatus = (String)queryResult[17];
        if (!isNull(queryResult[18])) {
            long rn = ((BigDecimal)queryResult[18]).longValue();
            this.releaseNum = rn;
        }
        if (!isNull(queryResult[19])) {
            long sn = ((BigDecimal)queryResult[19]).longValue();
            this.shipmentNum = sn;
        }
        this.shipmentQty = (BigDecimal)queryResult[20];
        this.dateMrpPromised = (Date)queryResult[21];
        this.processDate = (Date)queryResult[22];
        this.poPeriod = (String)queryResult[23];

        this.qtyOutstanding = SupplierPORecord.calculateOutstanding(this.shipmentQty, super.getSrLotQty());
    }

    public String getPoLineStatus() {
        return poLineStatus;
    }

    public void setPoLineStatus(String poLineStatus) {
        this.poLineStatus = poLineStatus;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public long getShipmentNum() {
        return shipmentNum;
    }

    public void setShipmentNum(long shipmentNum) {
        this.shipmentNum = shipmentNum;
    }

    public BigDecimal getShipmentQty() {
        return shipmentQty;
    }

    public void setShipmentQty(BigDecimal shipmentQty) {
        this.shipmentQty = shipmentQty;
    }

    public Date getDateMrpPromised() {
        return dateMrpPromised;
    }

    public void setDateMrpPromised(Date dateMrpPromised) {
        this.dateMrpPromised = dateMrpPromised;
    }

    public Date getProcessDate() {
        return processDate;
    }

    public void setProcessDate(Date processDate) {
        this.processDate = processDate;
    }

    public Date getPoDueDate() {
        return poDueDate;
    }

    public void setPoDueDate(Date poDueDate) {
        this.poDueDate = poDueDate;
    }


    public String getPoPeriod() {
        return poPeriod;
    }

    public void setPoPeriod(String poPeriod) {
        this.poPeriod = poPeriod;
    }

    public BigDecimal getQtyOutstanding() {
        return qtyOutstanding;
    }

    public void setQtyOutstanding(BigDecimal qtyOutstanding) {
        this.qtyOutstanding = qtyOutstanding;
    }

    public static BigDecimal calculateOutstanding(BigDecimal qtyOrdered, BigDecimal qtyTotal) {
        BigDecimal result = BigDecimal.ZERO;
        try {
            if (!isNull(qtyOrdered)) {
                result = qtyOrdered;
                if (!isNull(qtyTotal)) {
                    result = result.subtract(qtyTotal);
                }
            }    
        }
        catch (ArithmeticException e) {
            e.printStackTrace();
            logger.error("Error on calculating Supplier Performance PO Delivery Outstanding Calculation");
        }
        return result;
    }


}
