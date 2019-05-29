// LINT_TAG 38520F4FA0DCF9FEB5573E1C773FD1EF805F5EA899554088E9ED5E6088C97B50
package com.tiptech.tipqadatamodel.domain;

import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
public class TCMWORelation {
    private long id;
    private String businessUnit;
    private String parentName;
    private String childName;
    private String partNumber;
    private String description;
    private long quantity;
    private Date scheduledDate;
    private Date releaseDate;
    private String author;
    private Date authoredAt;
    private String active;
}
