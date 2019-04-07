package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
public class TCMWoRelationDTO {
    private long id;
    @JsonProperty(value = "parent")
    private long parentId;
    @JsonProperty(value = "parentWorkOrder")
    private String parentName;
    @JsonProperty(value = "child")
    private long childId;
    @JsonProperty(value = "childWorkOrder")
    private long childName;
    @JsonProperty(value = "partNumber")
    private String partNumber;
    @JsonProperty(value = "desc")
    private String description;
    @JsonProperty(value = "orderQuantity")
    private long quantity;
    @JsonProperty(value = "dateReleased")
    private Date scheduledDate;
    @JsonProperty(value = "dateScheduled")
    private Date releaseDate;
}
