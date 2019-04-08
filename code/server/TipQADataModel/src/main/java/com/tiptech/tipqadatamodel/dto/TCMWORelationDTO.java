package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.dao.GWorkOrdersWithPartDescription;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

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
