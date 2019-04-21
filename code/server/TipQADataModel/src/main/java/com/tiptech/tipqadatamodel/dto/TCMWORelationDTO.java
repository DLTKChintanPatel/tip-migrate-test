// LINT_TAG F96D5F7120B4468DE1ACEAA4DFF4EB8158FF3A877BDB01860F8B2DD6BDF2AC7E
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.dao.GWorkOrdersWithPartDescription;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.Date;

@Getter
@Setter
@NoArgsConstructor
public class TCMWORelationDTO extends TCMWORelationChildDTO {
    private long id;
    @JsonProperty(value = "parentWorkOrder")
    private String parentName;
    @JsonProperty(value = "revisedBy")
    private String author;
    @JsonProperty(value = "revisedAt")
    private Date authoredAt;

    public TCMWORelationDTO(TCMWORelation e) {
        setId(e.getId());
        setParentName(e.getParentName());
        setChildName(e.getChildName());
        setPartNumber(e.getPartNumber());
        setDescription(e.getDescription());
        setQuantity(new BigDecimal(e.getQuantity()));
        setScheduledDate(e.getScheduledDate());
        setReleaseDate(e.getReleaseDate());
        setAuthor(e.getAuthor());
        setAuthoredAt(e.getAuthoredAt());
        setActive(e.getActive());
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
}
