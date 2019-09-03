// LINT_TAG 9B35EC53B6F31230B93BC1E039E95A6FD79253AF7A436F97463CA1E9EADA1D7B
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
    private String hostTransactionTypeId;
    private String transactionType;
}
