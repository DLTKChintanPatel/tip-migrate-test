// LINT_TAG 2788FBFC3C447ACC6CF7B561C0815C268ADD2DDA740481CA54FA029AD957A8D7
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class SfeMaterialAllocationDTO {
    //IM_MATERIAL_ALLOCATION
    private String workOrder;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date coolerExpirationDate;
    private Long remainingCoolerMinutes;

    //TCM_INVENTORY
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date shelfLifeExpirationDate;

    //TCM_TRANSACTION
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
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
}
