// LINT_TAG D078477CF4130D89AEACA12C65B32E10B5C4FCB8D8E9FF54E0CD5CA1A45D4419
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dao.GWorkOrdersWithPartDescription;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class TCMWORelationDTO extends TCMWORelationChildDTO {
    private long tcmWoRelationPk;
    @JsonProperty(value = "parentWorkOrder")
    private String parentName;
    @JsonProperty(value = "revisedBy")
    private String author;
    @JsonProperty(value = "revisedAt")
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date authoredAt;
    
    public TCMWORelationDTO() { 
    } 
    
    public TCMWORelationDTO(TCMWORelation e) {
        super(e);
        this.tcmWoRelationPk = e.getTcmWoRelationPk();
        this.parentName = e.getParentName();
        this.author = e.getAuthor();
        this.authoredAt = e.getAuthoredAt();
    }

    public void setParent(GWorkOrders parent) {
        setParentName(parent.getWorkOrder());
    }
    
    public void setChild(GWorkOrdersWithPartDescription child) {
        setChildName(child.getWorkOrder());
        setPartNumber(child.getPartNumber());
        setDescription(child.getPartDescription());
        setQuantity(child.getOrderQty());
        setScheduledDate(child.getSchCompleteDate());
        setReleaseDate(child.getJobdate());
    }

    public long getTcmWoRelationPk() {
        return tcmWoRelationPk;
    }

    public void setTcmWoRelationPk(long tcmWoRelationPk) {
        this.tcmWoRelationPk = tcmWoRelationPk;
    }

    public String getParentName() {
        return parentName;
    }

    public void setParentName(String parentName) {
        this.parentName = parentName;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public Date getAuthoredAt() {
        return authoredAt;
    }

    public void setAuthoredAt(Date authoredAt) {
        this.authoredAt = authoredAt;
    }
}
