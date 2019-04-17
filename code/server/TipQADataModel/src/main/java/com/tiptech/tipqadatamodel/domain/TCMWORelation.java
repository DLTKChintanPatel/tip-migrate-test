// LINT_TAG 1A95348A4D49172EC08F0BB2F69432E2712281F370C1DC9B326BCEF0A688A5EA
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
