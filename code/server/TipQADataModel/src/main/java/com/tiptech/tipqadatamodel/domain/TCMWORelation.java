// LINT_TAG DC94EA18958A1FE56CB2348A307951994888E91DFA254AB7E356C2B211B5B76C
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
