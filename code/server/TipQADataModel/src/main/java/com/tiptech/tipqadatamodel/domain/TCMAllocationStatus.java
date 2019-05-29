// LINT_TAG 48DA08D7834E832B4EAAF66F79DB2EFC4358D09E3FA2866093BDED6A5C8AD607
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
