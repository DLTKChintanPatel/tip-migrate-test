// LINT_TAG 290BA82A0E7CAE85549998E306CA941749D033231C2D181140D82EF6E1AEC23D
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class SfeMaterialAllocationDTO {
    //IM_MATERIAL_ALLOCATION
    private String workOrder;
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date coolerExpirationDate;
    private Long remainingCoolerMinutes;

    //TCM_INVENTORY
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date shelfLifeExpirationDate;

    //TCM_TRANSACTION
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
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
