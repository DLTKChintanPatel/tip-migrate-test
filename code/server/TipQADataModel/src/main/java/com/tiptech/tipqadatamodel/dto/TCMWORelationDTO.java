package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.dao.GWorkOrdersWithPartDescription;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
public class TCMWORelationDTO extends TCMWORelationChildDTO {
    private long id;
    @JsonIgnore
    private long parentId;
    @JsonProperty(value = "parentWorkOrder")
    private String parentName;

    public TCMWORelationDTO(TCMWORelation e) {
        setId(e.getId());
        setParentId(e.getParentId());
        setParentName(e.getParentName());
        setChildId(e.getChildId());
        setChildName(e.getChildName());
        setPartNumber(e.getPartNumber());
        setDescription(e.getDescription());
        setQuantity(new BigDecimal(e.getQuantity()));
        setScheduledDate(e.getScheduledDate());
        setReleaseDate(e.getReleaseDate());
    }

    public void setParent(GWorkOrders parent) {
        setParentId(parent.getGWorkOrdersPk());
        setParentName(parent.getWorkOrder());
    }

    public void setChild(GWorkOrdersWithPartDescription child) {
        setChildId(child.getGWorkOrdersPk());
        setChildName(child.getWorkOrder());
        setPartNumber(child.getPartNumber());
        setDescription(child.getPartDescription());
        setQuantity(child.getOrderQty());
        setScheduledDate(child.getSchCompleteDate());
        setReleaseDate(child.getJobdate());
    }
}
