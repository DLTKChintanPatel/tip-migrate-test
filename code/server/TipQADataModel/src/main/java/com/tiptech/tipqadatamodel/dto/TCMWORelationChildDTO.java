// LINT_TAG D54092C554F285BC4301BAB7FF0AE311940146E504C0AADD1A998577A46156EB
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dao.GWorkOrdersWithPartDescription;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.math.BigDecimal;
import java.util.Date;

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
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date scheduledDate;
    @JsonProperty(value = "dateScheduled")
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date releaseDate;
    @JsonProperty(value = "rStatus")
    private String active;

    public TCMWORelationChildDTO() {
    }
    
    public TCMWORelationChildDTO(GWorkOrdersWithPartDescription workOrder) {
        this.childName = workOrder.getWorkOrder();
        this.partNumber = workOrder.getPartNumber();
        this.description = workOrder.getPartDescription();
        this.quantity = workOrder.getOrderQty();
        this.scheduledDate = workOrder.getSchCompleteDate();
        this.releaseDate = workOrder.getJobdate();
    }
    
    public TCMWORelationChildDTO(TCMWORelation e) {
        this.childName = e.getChildName();
        this.partNumber = e.getPartNumber();
        this.description = e.getDescription();
        this.quantity = new BigDecimal(e.getQuantity());
        this.scheduledDate = e.getScheduledDate();
        this.releaseDate = e.getReleaseDate();
        this.active = e.getActive();
    }

    public String getChildName() {
        return childName;
    }

    public void setChildName(String childName) {
        this.childName = childName;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public Date getScheduledDate() {
        return scheduledDate;
    }

    public void setScheduledDate(Date scheduledDate) {
        this.scheduledDate = scheduledDate;
    }

    public Date getReleaseDate() {
        return releaseDate;
    }

    public void setReleaseDate(Date releaseDate) {
        this.releaseDate = releaseDate;
    }

    public String getActive() {
        return active;
    }

    public void setActive(String active) {
        this.active = active;
    }
}
