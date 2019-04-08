package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TCMWORelationDTO extends TCMWORelationChildDTO {
    private long id;
    @JsonProperty(value = "parent")
    private long parentId;
    @JsonProperty(value = "parentWorkOrder")
    private String parentName;

    public TCMWORelationDTO(TCMWORelation e) {
        setId(e.getId());
    }
}
