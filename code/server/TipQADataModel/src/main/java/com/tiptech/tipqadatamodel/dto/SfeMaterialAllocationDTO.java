// LINT_TAG AD77D30C9AF5693340E86339E4DF91D1B46536E2586224D9EC150CD67AB38B1D
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class SfeMaterialAllocationDTO {
    //IM_MATERIAL_ALLOCATION
    private String workOrder;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date coolerExpirationDate;
    private Long remainingCoolerMinutes;

    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date matHandlingExpLifeDate;

    //TCM_INVENTORY
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeExpirationDate;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date shelfLifeWipExpirationDate;

    //TCM_TRANSACTION
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date roomTemperatureExpirationDate;

    public SfeMaterialAllocationDTO() { }
    public SfeMaterialAllocationDTO(Object[] element) {
        int i = 0;
        this.workOrder = (String)element[i++];
        this.coolerExpirationDate = (Date) element[i++];
        this.remainingCoolerMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.shelfLifeExpirationDate = (Date)element[i++];
        this.roomTemperatureExpirationDate = (Date)element[i++];
        this.shelfLifeWipExpirationDate = (Date)element[i++];
        this.matHandlingExpLifeDate = (Date)element[i++];
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Date getCoolerExpirationDate() {
        return coolerExpirationDate;
    }

    public void setCoolerExpirationDate(Date coolerExpirationDate) {
        this.coolerExpirationDate = coolerExpirationDate;
    }

    public Long getRemainingCoolerMinutes() {
        return remainingCoolerMinutes;
    }

    public void setRemainingCoolerMinutes(Long remainingCoolerMinutes) {
        this.remainingCoolerMinutes = remainingCoolerMinutes;
    }

    public Date getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public void setShelfLifeExpirationDate(Date shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public Date getRoomTemperatureExpirationDate() {
        return roomTemperatureExpirationDate;
    }

    public void setRoomTemperatureExpirationDate(Date roomTemperatureExpirationDate) {
        this.roomTemperatureExpirationDate = roomTemperatureExpirationDate;
    }

    public Date getMatHandlingExpLifeDate() {
        return matHandlingExpLifeDate;
    }

    public void setMatHandlingExpLifeDate(Date matHandlingExpLifeDate) {
        this.matHandlingExpLifeDate = matHandlingExpLifeDate;
    }

    public Date getShelfLifeWipExpirationDate() {
        return shelfLifeWipExpirationDate;
    }

    public void setShelfLifeWipExpirationDate(Date shelfLifeWipExpirationDate) {
        this.shelfLifeWipExpirationDate = shelfLifeWipExpirationDate;
    }
}
