// LINT_TAG 625C52980775D1CB5563328F1CB81B8A0F951405E80AC162E098C925D1C2187A
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.dao.GWorkOrdersWithPartDescription;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.Date;
//import jdk.nashorn.internal.objects.annotations.Getter;
//import jdk.nashorn.internal.objects.annotations.Setter;

@Getter
@Setter
@NoArgsConstructor
public class TCMWORelationChildDTO {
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
        setChildName(workOrder.getWorkOrder());
        setPartNumber(workOrder.getPartNumber());
        setDescription(workOrder.getPartDescription());
        setQuantity(workOrder.getOrderQty());
        setScheduledDate(workOrder.getSchCompleteDate());
        setReleaseDate(workOrder.getJobdate());
    }
}
