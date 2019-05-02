// LINT_TAG B913A626263AA7D66ABB20C09BA99014304411B64999E75196C71F8E4CA12D98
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
