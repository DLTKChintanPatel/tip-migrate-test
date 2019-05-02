// LINT_TAG B943736BCBF0ED130B86A76D72B0DEB6104A73F658FF06C75F7BE8175DEF85D4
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
