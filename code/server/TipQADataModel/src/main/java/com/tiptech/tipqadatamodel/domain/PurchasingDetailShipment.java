// LINT_TAG 500CF3F03314DD491A631D026A8A63471A6E2861148007EB600B1DC0762AEA42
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
public class PurchasingDetailShipment {
    private long shipmentNumber;
    private BigDecimal shipmentQuantity;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date scheduleDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateMrpNeeded;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOrigPromised;
    private String businessUnit; 
    
    public PurchasingDetailShipment(Object[] queryResult) {
        if (!isNull(queryResult[0])) {
            long sNum = ((BigDecimal)queryResult[0]).longValue();
            this.shipmentNumber = sNum;
        }
        this.shipmentQuantity = (BigDecimal)queryResult[1];
        this.scheduleDate = (Date)queryResult[2];
        this.dateMrpNeeded = (Date)queryResult[3];
        this.dateOrigPromised = (Date)queryResult[4];
        this.businessUnit = (String)queryResult[5];
    }

    public long getShipmentNumber() {
        return shipmentNumber;
    }

    public void setShipmentNumber(long shipmentNumber) {
        this.shipmentNumber = shipmentNumber;
    }

    public BigDecimal getShipmentQuantity() {
        return shipmentQuantity;
    }

    public void setShipmentQuantity(BigDecimal shipmentQuantity) {
        this.shipmentQuantity = shipmentQuantity;
    }

    public Date getScheduleDate() {
        return scheduleDate;
    }

    public void setScheduleDate(Date scheduleDate) {
        this.scheduleDate = scheduleDate;
    }

    public Date getDateMrpNeeded() {
        return dateMrpNeeded;
    }

    public void setDateMrpNeeded(Date dateMrpNeeded) {
        this.dateMrpNeeded = dateMrpNeeded;
    }

    public Date getDateOrigPromised() {
        return dateOrigPromised;
    }

    public void setDateOrigPromised(Date dateOrigPromised) {
        this.dateOrigPromised = dateOrigPromised;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
        
}
