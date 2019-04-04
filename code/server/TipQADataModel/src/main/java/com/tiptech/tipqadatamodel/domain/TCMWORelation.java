package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
public class TCMWORelation {
    private long id;
    private long parentId;
    private String parentName;
    private long childId;
    private long childName;
    private String partNumber;
    private String description;
    private long quantity;
    private Date scheduledDate;
    private Date releaseDate;
    private boolean active;
}
