package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.dao.GWorkOrdersWithPartDescription;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.Date;

@Getter
@Setter
@NoArgsConstructor
public class TCMWORelationChildDTO {
    @JsonIgnore
    private long childId;
    @JsonProperty(value = "childWorkOrder")
    private String childName;
    @JsonProperty(value = "partNumber")
    private String partNumber;
    @JsonProperty(value = "desc")
    private String description;
    @JsonProperty(value = "orderQuantity")
    private BigDecimal quantity;
    @JsonProperty(value = "dateReleased")
    private Date scheduledDate;
    @JsonProperty(value = "dateScheduled")
    private Date releaseDate;
    @JsonProperty(value = "rStatus")
    private String active;

    public TCMWORelationChildDTO(GWorkOrdersWithPartDescription workOrder) {
        setChildId(workOrder.getGWorkOrdersPk());
        setChildName(workOrder.getWorkOrder());
        setPartNumber(workOrder.getPartNumber());
        setDescription(workOrder.getPartDescription());
        setQuantity(workOrder.getOrderQty());
        setScheduledDate(workOrder.getSchCompleteDate());
        setReleaseDate(workOrder.getJobdate());
    }
}
