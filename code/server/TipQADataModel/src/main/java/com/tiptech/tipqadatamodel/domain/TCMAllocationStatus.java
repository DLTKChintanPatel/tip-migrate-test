// LINT_TAG 9D11215331D33CD24EC70838546C526EB31254047605305D2E537E341BBC19EF
package com.tiptech.tipqadatamodel.domain;


import lombok.Getter;
import lombok.Setter;

import java.io.Serializable;
import java.util.Date;

@Getter
@Setter
public class TCMAllocationStatus extends DomainBase implements Serializable {
    private long pk;
    private String title;
    private String description;
    private String businessUnit;
    private String author;
    private Date authoredAt;
    private String preventMaterialUsage;
    private String defaultForNewAllocation;
    private String active;
}
